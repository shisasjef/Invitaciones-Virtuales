/**
 * InvitaStudio Pro 360° — Servidor Local & Puente Móvil QR Ultra-Rápido (SSR + Brotli/Gzip)
 * Escucha en 0.0.0.0:8080 (http://192.168.0.3:8080 y http://localhost:8080)
 * Incluye:
 *  - Compresión Brotli (br) y Gzip en memoria (reduce el peso un 85% en el túnel público)
 *  - Pre-renderizado instantáneo en servidor (SSR) del Sobre, Título, Tema y Sello de Lacre 3D
 *  - Inlining de styles.css y recorte de paneles de Estudio en Modo Invitado (~6 KB iniciales)
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const os = require('os');
const zlib = require('zlib');
const crypto = require('crypto');
const { spawn, execFile } = require('child_process');

const PORT = 8080;
const ROOT_DIR = __dirname;
const STATE_FILE = path.join(ROOT_DIR, 'event-state.json');
const DOCS_DIR = path.join(ROOT_DIR, 'docs');
const GH_CONFIG_FILE = path.join(ROOT_DIR, 'github-config.json');
const CLOUDFLARED_BIN = fs.existsSync(path.join(ROOT_DIR, 'cloudflared.exe'))
  ? path.join(ROOT_DIR, 'cloudflared.exe')
  : null;

let publicTunnelUrl = '';
let tunnelProvider = '';
let activeTunnelProc = null;
let tunnelReconnectTimer = null;
let tunnelStartupTimer = null;
let tunnelWaiters = [];
let cachedData = { state: null, guests: null, updatedAt: 0 };
let diskWriteInFlight = false;
let diskWritePending = false;

// Caché en memoria de archivos estáticos comprimidos y medios binarios
const staticCache = new Map();
const mediaCache = new Map();
const mediaByHash = new Map();
const mediaUriByPath = new Map();

function parseDataImageUri(uri) {
  if (typeof uri !== 'string') return null;
  const match = uri.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]+)$/);
  if (!match) return null;
  return {
    mimeType: match[1],
    buffer: Buffer.from(match[2], 'base64')
  };
}

function registerMediaUri(uri) {
  if (typeof uri !== 'string' || !uri.startsWith('data:image/')) {
    return uri;
  }
  const hash = crypto.createHash('sha1').update(uri).digest('hex').slice(0, 20);
  let entry = mediaByHash.get(hash);
  if (!entry) {
    const parsed = parseDataImageUri(uri);
    if (!parsed) return uri;
    const ext = parsed.mimeType.includes('webp')
      ? 'webp'
      : parsed.mimeType.includes('png')
      ? 'png'
      : 'jpg';
    if (mediaByHash.size >= 160) {
      const oldestHash = mediaByHash.keys().next().value;
      mediaByHash.delete(oldestHash);
    }
    entry = { mimeType: parsed.mimeType, ext, buffer: parsed.buffer };
    mediaByHash.set(hash, entry);
  }
  const urlPath = `/api/media/img/${hash}.${entry.ext}`;
  if (mediaUriByPath.size >= 160 && !mediaUriByPath.has(urlPath)) {
    const oldestPath = mediaUriByPath.keys().next().value;
    mediaUriByPath.delete(oldestPath);
  }
  mediaUriByPath.set(urlPath, uri);
  return urlPath;
}

function warmMediaStore(state) {
  if (!state) return;
  if (typeof state.coverImage === 'string') {
    registerMediaUri(state.coverImage);
  }
  if (Array.isArray(state.gallery)) {
    state.gallery.forEach(img => registerMediaUri(img));
  }
}

function getMediaEntry(cacheKey, uri) {
  const fullKey = `${cachedData.updatedAt || 0}:${cacheKey}`;
  if (mediaCache.has(fullKey)) {
    return mediaCache.get(fullKey);
  }
  const parsed = parseDataImageUri(uri);
  if (!parsed) return null;
  if (mediaCache.size > 40) {
    mediaCache.clear();
  }
  mediaCache.set(fullKey, parsed);
  return parsed;
}

function buildGuestSafeData(data, parsedUrl = null) {
  if (!data || !data.state) return data;
  const guestState = { ...data.state };
  if (typeof guestState.coverImage === 'string' && guestState.coverImage.startsWith('data:image/')) {
    guestState.coverImage = registerMediaUri(guestState.coverImage);
  }
  if (Array.isArray(guestState.gallery)) {
    guestState.gallery = guestState.gallery.map(img =>
      typeof img === 'string' && img.startsWith('data:image/')
        ? registerMediaUri(img)
        : img
    );
  }
  let safeGuests = [];
  if (parsedUrl && parsedUrl.searchParams && Array.isArray(data.guests)) {
    const gid = parsedUrl.searchParams.get('gid');
    const guestName = parsedUrl.searchParams.get('guest');
    let match = null;
    if (gid) {
      match = data.guests.find(g => g && g.id === gid) || null;
    }
    if (!match && guestName) {
      match =
        data.guests.find(g => g && g.name && g.name.toLowerCase() === guestName.toLowerCase()) ||
        null;
    }
    if (match) {
      safeGuests = [{ ...match, phone: '' }];
    }
  }
  return { state: guestState, guests: safeGuests, updatedAt: data.updatedAt };
}

function serveCachedDataImage(res, cacheKey, src) {
  if (typeof src === 'string' && src.startsWith('data:image/')) {
    const entry = getMediaEntry(cacheKey, src);
    if (!entry) {
      res.writeHead(404);
      res.end('Imagen no válida');
      return;
    }
    res.writeHead(200, {
      'Content-Type': entry.mimeType,
      'Content-Length': entry.buffer.length,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Access-Control-Allow-Origin': '*'
    });
    res.end(entry.buffer);
    return;
  }
  if (typeof src === 'string' && src.startsWith('http')) {
    res.writeHead(302, {
      Location: src,
      'Access-Control-Allow-Origin': '*'
    });
    res.end();
    return;
  }
  res.writeHead(404);
  res.end('Imagen no encontrada');
}

async function saveStateToDiskAsync() {
  if (diskWriteInFlight) {
    diskWritePending = true;
    return;
  }
  diskWriteInFlight = true;
  try {
    do {
      diskWritePending = false;
      const json = JSON.stringify(cachedData, null, 2);
      const tmpFile = `${STATE_FILE}.tmp`;
      await fs.promises.writeFile(tmpFile, json, 'utf8');
      await fs.promises.rename(tmpFile, STATE_FILE);
    } while (diskWritePending);
  } catch (err) {
    console.warn('Error guardando event-state.json:', err.message);
  } finally {
    diskWriteInFlight = false;
  }
}

// Cargar estado previo si existe en disco
try {
  if (fs.existsSync(STATE_FILE)) {
    cachedData = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
    warmMediaStore(cachedData && cachedData.state);
    ensureActiveCloudSyncKey();
  }
} catch (err) {
  console.warn('No se pudo leer event-state.json inicial:', err.message);
}

// ==========================================================================
// UTILIDADES DE GITHUB PAGES MULTI-EVENTO (CARPETAS EN /docs/<slug>/)
// ==========================================================================

function slugifyText(str) {
  return (
    String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'evento'
  );
}

function sanitizeRepoName(str) {
  const cleaned = String(str || '')
    .trim()
    .replace(/^\/+|\/+$/g, '')
    .replace(/\.git$/i, '')
    .replace(/[^A-Za-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
  return cleaned || 'invitaciones';
}

function findGitBinary() {
  const candidates = [
    'C:\\Program Files\\Git\\cmd\\git.exe',
    path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Git', 'cmd', 'git.exe')
  ];
  const ghDesktopRoot = path.join(process.env.LOCALAPPDATA || '', 'GitHubDesktop');
  try {
    if (ghDesktopRoot && fs.existsSync(ghDesktopRoot)) {
      const appDirs = fs
        .readdirSync(ghDesktopRoot)
        .filter(d => d.startsWith('app-'))
        .sort()
        .reverse();
      appDirs.forEach(d => {
        candidates.push(path.join(ghDesktopRoot, d, 'resources', 'app', 'git', 'cmd', 'git.exe'));
      });
    }
  } catch (e) {}
  for (const cand of candidates) {
    if (cand && fs.existsSync(cand)) return cand;
  }
  return 'git';
}

function findGitHubDesktopExe() {
  const exe = path.join(process.env.LOCALAPPDATA || '', 'GitHubDesktop', 'GitHubDesktop.exe');
  return exe && fs.existsSync(exe) ? exe : null;
}

function runGit(args, timeoutMs = 25000) {
  return new Promise(resolve => {
    const gitBin = findGitBinary();
    execFile(
      gitBin,
      args,
      {
        cwd: ROOT_DIR,
        windowsHide: true,
        timeout: timeoutMs,
        env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }
      },
      (err, stdout, stderr) => {
        if (err) {
          const code = typeof err.code === 'number' ? err.code : 1;
          resolve({
            code,
            stdout: String(stdout || '').trim(),
            stderr: String(stderr || err.message || '').trim()
          });
          return;
        }
        resolve({
          code: 0,
          stdout: String(stdout || '').trim(),
          stderr: String(stderr || '').trim()
        });
      }
    );
  });
}

function parseGithubOriginUrl(url) {
  const m = String(url || '')
    .trim()
    .match(/github\.com[:/]([^/\s]+)\/([^/\s]+?)(?:\.git)?$/i);
  return m ? { username: m[1], repo: m[2] } : null;
}

function loadGithubConfigSync() {
  let cfg = { username: '', repo: 'invitaciones', syncSecret: '' };
  let changed = false;
  try {
    if (fs.existsSync(GH_CONFIG_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(GH_CONFIG_FILE, 'utf8'));
      if (parsed && typeof parsed === 'object') {
        cfg = { ...cfg, ...parsed };
      }
    }
  } catch (e) {}
  if (!cfg.repo) {
    cfg.repo = 'invitaciones';
    changed = true;
  }
  if (!cfg.syncSecret) {
    cfg.syncSecret = crypto.randomBytes(16).toString('hex');
    changed = true;
  }
  if (changed) saveGithubConfigSync(cfg);
  return cfg;
}

function saveGithubConfigSync(cfg) {
  try {
    fs.writeFileSync(
      GH_CONFIG_FILE,
      JSON.stringify(
        {
          username: cfg.username || '',
          repo: cfg.repo || 'invitaciones',
          syncSecret: cfg.syncSecret || ''
        },
        null,
        2
      ),
      'utf8'
    );
  } catch (e) {}
}

let cloudSyncPromise = null;

function computeCloudSyncKey(rawSlug, syncSecret) {
  const clean = slugifyText(rawSlug || 'evento');
  const secret = syncSecret || 'invitastudio-default';
  const hex = crypto.createHash('sha1').update(`invitastudio-rsvp-v1:${secret}:${clean}`).digest('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-4${hex.slice(13, 16)}-8${hex.slice(17, 20)}-${hex.slice(20, 32)}`;
}

function ensureActiveCloudSyncKey() {
  const cfg = loadGithubConfigSync();
  if (!cachedData || typeof cachedData !== 'object') return '';
  if (!cachedData.state || typeof cachedData.state !== 'object') cachedData.state = {};
  const slug = slugifyText(cachedData.state.eventSlug || cachedData.state.title || 'evento');
  const expectedKey = computeCloudSyncKey(slug, cfg.syncSecret);
  if (cachedData.state.cloudSyncKey !== expectedKey) {
    cachedData.state.cloudSyncKey = expectedKey;
  }
  return expectedKey;
}

function fetchCloudRsvpDoc(cloudKey) {
  return new Promise(resolve => {
    if (!cloudKey) return resolve({ updatedAt: 0, clearedAt: 0, rsvps: [] });
    const req = https.get(`https://textdb.dev/api/data/${cloudKey}?t=${Date.now()}`, { timeout: 6000 }, res => {
      let raw = '';
      res.on('data', chunk => {
        raw += chunk;
      });
      res.on('end', () => {
        if (res.statusCode < 200 || res.statusCode >= 300 || !raw.trim()) {
          resolve({ updatedAt: 0, clearedAt: 0, rsvps: [] });
          return;
        }
        try {
          const parsed = JSON.parse(raw);
          resolve(parsed && typeof parsed === 'object' ? parsed : { updatedAt: 0, clearedAt: 0, rsvps: [] });
        } catch (e) {
          resolve({ updatedAt: 0, clearedAt: 0, rsvps: [] });
        }
      });
    });
    req.on('timeout', () => req.destroy());
    req.on('error', () => resolve({ updatedAt: 0, clearedAt: 0, rsvps: [] }));
  });
}

function pushCloudRsvpDoc(cloudKey, docObj) {
  return new Promise(resolve => {
    if (!cloudKey) return resolve(false);
    try {
      const payload = Buffer.from(JSON.stringify(docObj), 'utf8');
      const req = https.request(
        {
          hostname: 'textdb.dev',
          path: `/api/data/${cloudKey}`,
          method: 'POST',
          headers: {
            'Content-Type': 'text/plain',
            'Content-Length': payload.length
          },
          timeout: 6000
        },
        res => {
          res.resume();
          res.on('end', () => resolve(res.statusCode >= 200 && res.statusCode < 300));
        }
      );
      req.on('timeout', () => req.destroy());
      req.on('error', () => resolve(false));
      req.write(payload);
      req.end();
    } catch (e) {
      resolve(false);
    }
  });
}

function syncCloudRsvpsOnce() {
  if (cloudSyncPromise) return cloudSyncPromise;
  cloudSyncPromise = (async () => {
    const cloudKey = ensureActiveCloudSyncKey();
    if (!cloudKey) return { imported: 0 };
    try {
      const remote = await fetchCloudRsvpDoc(cloudKey);
      if (!remote || !Array.isArray(remote.rsvps) || !remote.rsvps.length) {
        return { imported: 0 };
      }
      const localClearedAt = Number(cachedData.clearedAt || 0);
      const deletedMap =
        cachedData.deletedRsvps && typeof cachedData.deletedRsvps === 'object' ? cachedData.deletedRsvps : {};
      if (!Array.isArray(cachedData.guests)) cachedData.guests = [];
      const demoIds = new Set(['g1', 'g2', 'g3', 'g4', 'g5', 'g6']);
      let imported = 0;

      for (const g of remote.rsvps) {
        if (!g || typeof g !== 'object' || demoIds.has(g.id)) continue;
        const guestName = String(g.name || '').trim();
        if (!guestName) continue;
        const lowerName = guestName.toLowerCase();
        const subAt = Number(g.submittedAt || remote.updatedAt || 0);
        const delTime = Math.max(Number(deletedMap[g.id] || 0), Number(deletedMap[`name:${lowerName}`] || 0));
        if (subAt <= localClearedAt || subAt <= delTime) continue;

        const existingIdx = cachedData.guests.findIndex(
          x => x && ((g.id && x.id === g.id) || (x.name && x.name.toLowerCase() === lowerName))
        );
        if (existingIdx >= 0) {
          const existing = cachedData.guests[existingIdx];
          if (subAt > Number(existing.submittedAt || 0)) {
            cachedData.guests[existingIdx] = {
              ...existing,
              name: guestName,
              status: g.status || existing.status || 'confirmed',
              maxPasses: g.maxPasses || existing.maxPasses || 1,
              adults: Number(g.adults ?? existing.adults ?? 0),
              kids: Number(g.kids ?? existing.kids ?? 0),
              attendeesDiet: Array.isArray(g.attendeesDiet) ? g.attendeesDiet : existing.attendeesDiet || [],
              phone: g.phone || existing.phone || '',
              song: g.song || existing.song || '',
              message: g.message ?? '',
              table: existing.table || g.table || 'Por asignar',
              submittedAt: subAt,
              updatedAt: 'Recién (Web)'
            };
            imported++;
          }
        } else {
          cachedData.guests.unshift({
            id: g.id || `g_${Date.now()}`,
            name: guestName,
            status: g.status || 'confirmed',
            maxPasses: g.maxPasses || Math.max(1, Number(g.adults || 0) + Number(g.kids || 0)),
            adults: Number(g.adults ?? 0),
            kids: Number(g.kids ?? 0),
            attendeesDiet: Array.isArray(g.attendeesDiet) ? g.attendeesDiet : [],
            phone: g.phone || '',
            song: g.song || '',
            message: g.message || '',
            table: g.table || 'Por asignar',
            submittedAt: subAt,
            updatedAt: 'Recién (Web)'
          });
          imported++;
        }
      }

      if (imported > 0) {
        cachedData.updatedAt = Date.now();
        saveStateToDiskAsync();
      }
      return { imported };
    } catch (e) {
      return { imported: 0, error: e.message };
    } finally {
      cloudSyncPromise = null;
    }
  })();
  return cloudSyncPromise;
}

async function resolveGithubStatusInfo() {
  const cfg = loadGithubConfigSync();
  const gitInitialized = fs.existsSync(path.join(ROOT_DIR, '.git'));
  const verRes = await runGit(['--version'], 5000);
  const gitAvailable = verRes.code === 0;

  let originUrl = '';
  if (gitAvailable && gitInitialized) {
    const remRes = await runGit(['remote', 'get-url', 'origin'], 5000);
    if (remRes.code === 0 && remRes.stdout) {
      originUrl = remRes.stdout;
      const parsedOrigin = parseGithubOriginUrl(originUrl);
      if (parsedOrigin) {
        cfg.username = parsedOrigin.username;
        cfg.repo = parsedOrigin.repo;
        saveGithubConfigSync(cfg);
      }
    }
  }

  if (gitAvailable && !cfg.username) {
    const nameRes = await runGit(['config', '--global', 'user.name'], 4000);
    if (nameRes.code === 0 && nameRes.stdout) {
      cfg.username = nameRes.stdout.trim();
    }
  }

  return {
    gitAvailable,
    gitInitialized,
    hasOriginRemote: Boolean(originUrl),
    originUrl,
    hasDesktopApp: Boolean(findGitHubDesktopExe()),
    username: cfg.username || '',
    repo: cfg.repo || 'invitaciones',
    publishedEvents: listPublishedEvents()
  };
}

function listPublishedEvents() {
  const items = [];
  try {
    if (!fs.existsSync(DOCS_DIR)) return items;
    const entries = fs.readdirSync(DOCS_DIR, { withFileTypes: true });
    for (const ent of entries) {
      if (!ent.isDirectory() || ent.name === 'assets' || ent.name.startsWith('.')) continue;
      const metaPath = path.join(DOCS_DIR, ent.name, 'meta.json');
      if (fs.existsSync(metaPath)) {
        try {
          const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
          items.push(meta);
        } catch (e) {}
      }
    }
    items.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  } catch (e) {}
  return items;
}

const FONT_FAMILIES = {
  'Great Vibes': "'Great Vibes', cursive",
  'Alex Brush': "'Alex Brush', cursive",
  'Parisienne': "'Parisienne', cursive",
  'Allura': "'Allura', cursive",
  'Pinyon Script': "'Pinyon Script', cursive",
  'Sacramento': "'Sacramento', cursive",
  'Tangerine': "'Tangerine', cursive",
  'Dancing Script': "'Dancing Script', cursive",
  'Cormorant Garamond': "'Cormorant Garamond', serif",
  'Playfair Display': "'Playfair Display', serif",
  'Cinzel': "'Cinzel', serif",
  'Cinzel Decorative': "'Cinzel Decorative', serif",
  'Bodoni Moda': "'Bodoni Moda', serif",
  'Prata': "'Prata', serif",
  'Libre Baskerville': "'Libre Baskerville', serif",
  'Marcellus': "'Marcellus', serif",
  'Tenor Sans': "'Tenor Sans', sans-serif",
  'Josefin Sans': "'Josefin Sans', sans-serif",
  'Montserrat': "'Montserrat', sans-serif",
  'Fredoka': "'Fredoka', sans-serif"
};

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildServerWaxSealSvg(initials, badgeText, shape = 'classic-drops', fontFamily = "'Great Vibes', cursive") {
  const cleanInitials = escapeHtml((initials || 'V').trim().slice(0, 6));
  const rawLen = (initials || 'V').trim().slice(0, 6).length;
  const fontSize = rawLen <= 1 ? 42 : rawLen === 2 ? 34 : rawLen === 3 ? 28 : rawLen === 4 ? 24 : 19;

  const waxShapes = {
    'classic-drops': {
      outer: 'M 100,12 C 124,9 146,19 164,34 C 181,49 191,72 189,98 C 187,123 184,148 166,165 C 147,183 123,190 97,188 C 72,186 52,179 34,161 C 16,143 9,120 12,94 C 15,68 24,44 43,28 C 61,13 78,15 100,12 Z',
      rim: 'M 100,20 C 121,18 141,26 157,40 C 172,54 181,74 179,97 C 177,120 174,142 158,157 C 141,173 120,179 97,177 C 75,175 57,169 41,153 C 25,137 19,117 22,94 C 25,71 33,50 49,35 C 65,22 80,22 100,20 Z',
      drops: `
        <path d="M 24,33 C 20,30 16,35 19,40 C 22,44 28,39 24,33 Z" fill="url(#waxOuterGrad)" />
        <path d="M 176,158 C 182,154 189,162 183,169 C 177,175 168,167 176,158 Z" fill="url(#waxOuterGrad)" />
        <circle cx="163" cy="177" r="3.2" fill="url(#waxOuterGrad)" />
      `
    },
    'royal-wave': {
      outer: 'M 100,10 C 119,14 139,11 156,23 C 174,35 189,54 188,76 C 187,98 193,121 180,141 C 168,160 148,175 127,184 C 106,192 83,185 62,179 C 40,172 20,157 13,135 C 6,113 15,90 14,68 C 13,45 28,25 49,17 C 69,9 82,6 100,10 Z',
      rim: 'M 100,19 C 117,22 135,20 150,31 C 166,42 179,58 178,78 C 177,97 182,118 171,135 C 160,152 143,165 124,173 C 105,180 85,174 66,169 C 47,163 29,149 23,130 C 17,110 25,90 24,70 C 23,50 36,32 55,25 C 73,18 84,16 100,19 Z',
      drops: `
        <circle cx="176" cy="34" r="3.5" fill="url(#waxOuterGrad)" />
        <path d="M 98,191 C 103,190 106,196 100,198 C 94,199 93,192 98,191 Z" fill="url(#waxOuterGrad)" />
      `
    },
    'vintage-drip': {
      outer: 'M 100,12 C 125,10 149,18 167,35 C 184,51 190,76 187,100 C 184,122 188,144 172,160 C 160,172 142,174 131,184 C 124,191 121,199 114,198 C 107,197 107,186 96,184 C 72,180 48,176 31,158 C 14,140 10,115 13,90 C 16,65 27,41 47,26 C 65,12 78,14 100,12 Z',
      rim: 'M 100,21 C 122,19 143,26 159,41 C 174,56 179,78 177,99 C 174,119 177,138 163,152 C 151,164 132,169 114,174 C 95,178 55,168 39,151 C 24,135 20,113 23,90 C 26,68 36,47 54,34 C 70,21 81,23 100,21 Z',
      drops: `
        <path d="M 88,190 C 92,189 95,196 89,198 C 84,199 83,192 88,190 Z" fill="url(#waxOuterGrad)" />
        <circle cx="76" cy="187" r="2.8" fill="url(#waxOuterGrad)" />
        <circle cx="179" cy="150" r="3.4" fill="url(#waxOuterGrad)" />
      `
    }
  };

  const selectedShape = waxShapes[shape] || waxShapes['classic-drops'];
  const ringLabel = escapeHtml((badgeText || 'INVITACIÓN ESPECIAL').toUpperCase().slice(0, 26));

  return `<svg viewBox="0 0 200 202" class="w-full h-full overflow-visible" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="waxOuterGrad" cx="32%" cy="28%" r="72%">
        <stop offset="0%" stop-color="var(--wax-highlight)" />
        <stop offset="28%" stop-color="var(--wax-base)" />
        <stop offset="68%" stop-color="var(--wax-mid)" />
        <stop offset="92%" stop-color="var(--wax-dark)" />
        <stop offset="100%" stop-color="var(--wax-deep)" />
      </radialGradient>
      <linearGradient id="waxRimBevel" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--wax-highlight)" stop-opacity="0.85" />
        <stop offset="45%" stop-color="var(--wax-base)" stop-opacity="0.2" />
        <stop offset="100%" stop-color="var(--wax-deep)" stop-opacity="0.85" />
      </linearGradient>
      <linearGradient id="waxPressedCavity" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="var(--wax-deep)" />
        <stop offset="22%" stop-color="var(--wax-dark)" />
        <stop offset="75%" stop-color="var(--wax-mid)" />
        <stop offset="100%" stop-color="var(--wax-base)" />
      </linearGradient>
      <linearGradient id="waxInnerShadowRing" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.45" />
        <stop offset="50%" stop-color="#000000" stop-opacity="0.08" />
        <stop offset="100%" stop-color="#ffffff" stop-opacity="0.35" />
      </linearGradient>
      <path id="waxCircleTextPathTop" d="M 52,100 A 48,48 0 1,1 148,100" />
      <path id="waxCircleTextPathBottom" d="M 148,100 A 48,48 0 1,1 52,100" />
    </defs>
    ${selectedShape.drops}
    <path d="${selectedShape.outer}" fill="url(#waxOuterGrad)" stroke="var(--wax-deep)" stroke-width="1" />
    <path d="${selectedShape.rim}" fill="none" stroke="url(#waxRimBevel)" stroke-width="5.5" opacity="0.85" />
    <path d="M 42,52 C 58,30 85,22 114,24" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.28" />
    <circle cx="100" cy="100" r="61" fill="url(#waxPressedCavity)" stroke="url(#waxInnerShadowRing)" stroke-width="3.5" />
    <circle cx="100" cy="100" r="55" fill="none" stroke="var(--wax-engraved)" stroke-width="1" stroke-dasharray="2.5 2.5" opacity="0.7" />
    <circle cx="100" cy="100" r="41" fill="none" stroke="var(--wax-engraved)" stroke-width="0.9" opacity="0.55" />
    <text font-size="6.2" font-weight="700" letter-spacing="1.7" fill="var(--wax-engraved)" opacity="0.78" text-anchor="middle">
      <textPath href="#waxCircleTextPathTop" startOffset="50%">★ ${ringLabel} ★</textPath>
    </text>
    <text font-size="6" font-weight="700" letter-spacing="1.8" fill="var(--wax-engraved)" opacity="0.72" text-anchor="middle">
      <textPath href="#waxCircleTextPathBottom" startOffset="50%">• INVITACIÓN PERSONAL •</textPath>
    </text>
    <text x="100" y="73" text-anchor="middle" font-size="8.5" fill="var(--wax-engraved)" opacity="0.85" letter-spacing="3">★ ★ ★</text>
    <line x1="72" y1="78" x2="128" y2="78" stroke="var(--wax-engraved)" stroke-width="1" opacity="0.6" />
    <text x="100.8" y="109.4" text-anchor="middle" font-size="${fontSize}" font-weight="700" style="font-family: ${fontFamily};" fill="#ffffff" opacity="0.28">${cleanInitials}</text>
    <text x="99.2" y="106.8" text-anchor="middle" font-size="${fontSize}" font-weight="700" style="font-family: ${fontFamily};" fill="#000000" opacity="0.5">${cleanInitials}</text>
    <text x="100" y="108" text-anchor="middle" font-size="${fontSize}" font-weight="700" style="font-family: ${fontFamily};" fill="var(--wax-engraved)">${cleanInitials}</text>
    <line x1="72" y1="120" x2="128" y2="120" stroke="var(--wax-engraved)" stroke-width="1" opacity="0.6" />
    <text x="100" y="131" text-anchor="middle" font-size="8.5" fill="var(--wax-engraved)" opacity="0.85" letter-spacing="3">★ ★ ★</text>
  </svg>`;
}

function getLocalLanIp() {
  const interfaces = os.networkInterfaces();
  let fallbackIp = '127.0.0.1';
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        if (iface.address.startsWith('192.168.') || iface.address.startsWith('10.')) {
          return iface.address;
        }
        fallbackIp = iface.address;
      }
    }
  }
  return fallbackIp;
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function formatWhatsappPhone(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  const hasExplicitIntl = trimmed.startsWith('+') || trimmed.startsWith('00');
  let digits = trimmed.replace(/\D/g, '');
  if (!digits) return '';
  if (trimmed.startsWith('00')) digits = digits.slice(2);
  if (hasExplicitIntl && !digits.startsWith('54')) return digits;
  if (digits.startsWith('54')) {
    let rest = digits.slice(2);
    if (rest.startsWith('9')) rest = rest.slice(1);
    if (rest.startsWith('0')) rest = rest.slice(1);
    if (rest.startsWith('1115') && rest.length === 12) rest = '11' + rest.slice(4);
    return '549' + rest;
  }
  if (digits.startsWith('0')) {
    let rest = digits.slice(1);
    if (rest.startsWith('1115') && rest.length === 12) {
      rest = '11' + rest.slice(4);
    } else if (rest.length === 12) {
      for (const areaLen of [2, 3, 4]) {
        if (rest.slice(areaLen, areaLen + 2) === '15') {
          rest = rest.slice(0, areaLen) + rest.slice(areaLen + 2);
          break;
        }
      }
    }
    return '549' + rest;
  }
  if (digits.length === 10 && digits.startsWith('15')) return '54911' + digits.slice(2);
  if (digits.length === 12 && digits.startsWith('1115')) return '54911' + digits.slice(4);
  if (digits.length === 10) return '549' + digits;
  return digits;
}

function buildServerInvitationHtml(s, activeGuest = null) {
  const target = s.eventDate ? new Date(s.eventDate).getTime() : 0;
  const diff = target && !Number.isNaN(target) ? Math.max(0, target - Date.now()) : 0;
  const days = String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0');
  const hours = String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0');
  const mins = String(Math.floor((diff / 1000 / 60) % 60)).padStart(2, '0');
  const secs = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');

  const guestPassBanner = activeGuest
    ? `<div class="mx-4 -mt-6 relative z-20 inv-card text-center border-2" style="border-color: var(--inv-primary);">
        <div class="text-[10px] font-bold uppercase tracking-widest" style="color: var(--inv-primary);">
          🎟️ Invitación Personalizada Exclusiva
        </div>
        <div class="invitation-heading text-2xl font-bold mt-0.5">${escapeHtml(activeGuest.name)}</div>
        <div class="text-xs mt-1 opacity-85">
          Hemos reservado con mucho cariño <strong>${escapeHtml(activeGuest.maxPasses)} ${activeGuest.maxPasses === 1 ? 'lugar' : 'lugares'}</strong> para ustedes
          ${activeGuest.table && activeGuest.table !== 'Por asignar' ? ` • <strong>${escapeHtml(activeGuest.table)}</strong>` : ''}
        </div>
      </div>`
    : '';

  const sections = Array.isArray(s.sectionsOrder)
    ? s.sectionsOrder
    : [
        { id: 'countdown', enabled: true },
        { id: 'locations', enabled: true },
        { id: 'timeline', enabled: true },
        { id: 'gallery', enabled: true },
        { id: 'dresscode', enabled: true },
        { id: 'gifts', enabled: true },
        { id: 'rsvp', enabled: true }
      ];

  const renderBlock = secId => {
    switch (secId) {
      case 'countdown':
        return `<div class="inv-card text-center space-y-4">
          <div class="text-[11px] font-bold uppercase tracking-widest" style="color: var(--inv-primary);">Reserva este Momento</div>
          <div class="invitation-heading text-2xl font-bold">${escapeHtml(s.dateDisplay || '')}</div>
          <div class="flex items-center justify-center gap-2 sm:gap-3">
            <div class="countdown-box"><div id="cd-days" class="invitation-heading text-2xl font-bold" style="color: var(--inv-primary);">${days}</div><div class="text-[10px] uppercase tracking-wider opacity-70">Días</div></div>
            <div class="countdown-box"><div id="cd-hours" class="invitation-heading text-2xl font-bold" style="color: var(--inv-primary);">${hours}</div><div class="text-[10px] uppercase tracking-wider opacity-70">Horas</div></div>
            <div class="countdown-box"><div id="cd-mins" class="invitation-heading text-2xl font-bold" style="color: var(--inv-primary);">${mins}</div><div class="text-[10px] uppercase tracking-wider opacity-70">Min</div></div>
            <div class="countdown-box"><div id="cd-secs" class="invitation-heading text-2xl font-bold" style="color: var(--inv-primary);">${secs}</div><div class="text-[10px] uppercase tracking-wider opacity-70">Seg</div></div>
          </div>
          <div class="pt-1">
            <button onclick="window.app && app.openCalendarModal()" class="inv-btn-outline text-xs">📅 Agendar en mi Calendario</button>
          </div>
        </div>`;
      case 'locations': {
        const ceremonyHtml = s.showCeremony
          ? `<div class="inv-card text-center space-y-3">
              <div class="w-11 h-11 rounded-full mx-auto flex items-center justify-center text-lg" style="background: var(--inv-primary-light); color: var(--inv-primary);">🕊️</div>
              <div>
                <div class="text-[10px] font-bold uppercase tracking-widest opacity-60">Ceremonia</div>
                <h3 class="invitation-heading text-2xl font-bold mt-0.5">${escapeHtml(s.ceremonyName || '')}</h3>
                <div class="text-xs font-semibold mt-1" style="color: var(--inv-primary);">${escapeHtml(s.ceremonyTime || '')}</div>
                <p class="text-xs opacity-75 mt-1">${escapeHtml(s.ceremonyAddress || '')}</p>
              </div>
              <div class="flex flex-wrap items-center justify-center gap-2 pt-1">
                <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.ceremonyName || ''} ${s.ceremonyAddress || ''}`.trim())}" target="_blank" class="inv-btn-primary text-xs">📍 Cómo llegar (Maps)</a>
              </div>
            </div>`
          : '';
        return `${ceremonyHtml}
          <div class="inv-card text-center space-y-3">
            <div class="w-11 h-11 rounded-full mx-auto flex items-center justify-center text-lg" style="background: var(--inv-primary-light); color: var(--inv-primary);">🥂</div>
            <div>
              <div class="text-[10px] font-bold uppercase tracking-widest opacity-60">Lugar de Celebración</div>
              <h3 class="invitation-heading text-2xl font-bold mt-0.5">${escapeHtml(s.partyName || '')}</h3>
              <div class="text-xs font-semibold mt-1" style="color: var(--inv-primary);">${escapeHtml(s.partyTime || '')}</div>
              <p class="text-xs opacity-75 mt-1">${escapeHtml(s.partyAddress || '')}</p>
            </div>
            <div class="flex flex-wrap items-center justify-center gap-2 pt-1">
              <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.partyName || ''} ${s.partyAddress || ''}`.trim())}" target="_blank" class="inv-btn-primary text-xs">📍 Cómo llegar (Maps)</a>
            </div>
          </div>`;
      }
      case 'timeline':
        if (!Array.isArray(s.timeline) || !s.timeline.length) return '';
        return `<div class="inv-card space-y-4">
          <div class="text-center">
            <div class="text-[10px] font-bold uppercase tracking-widest" style="color: var(--inv-primary);">Paso a Paso</div>
            <h3 class="invitation-heading text-2xl font-bold">Momentos del Evento</h3>
          </div>
          <div class="timeline-line space-y-4 pl-2">
            ${s.timeline.map(item => `<div class="flex items-start gap-3.5 relative">
              <div class="w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-xs font-bold z-10 shadow-sm" style="background: var(--inv-primary); color: var(--inv-on-primary, #fff);">✨</div>
              <div class="pt-0.5">
                <span class="text-[11px] font-bold uppercase tracking-wider" style="color: var(--inv-primary);">${escapeHtml(item.time)}</span>
                <h4 class="font-bold text-sm">${escapeHtml(item.title)}</h4>
                <p class="text-xs opacity-75">${escapeHtml(item.desc)}</p>
              </div>
            </div>`).join('')}
          </div>
        </div>`;
      case 'gallery':
        if (!Array.isArray(s.gallery) || !s.gallery.length) return '';
        return `<div class="inv-card space-y-3.5">
          <div class="text-center">
            <div class="text-[10px] font-bold uppercase tracking-widest" style="color: var(--inv-primary);">Recuerdos</div>
            <h3 class="invitation-heading text-2xl font-bold">Álbum de Fotos</h3>
            <p class="text-[11px] opacity-70">Tocá cualquier imagen para verla en detalle</p>
          </div>
          <div class="guest-gallery-grid grid grid-cols-2 gap-2.5">
            ${s.gallery.map(src => `<div onclick="window.app && app.openLightbox('${escapeHtml(src)}')" class="guest-gallery-card aspect-[4/3] rounded-2xl overflow-hidden cursor-zoom-in border shadow-sm" style="border-color: var(--inv-border);">
              <img data-guest-src="${escapeHtml(src)}" data-loaded="0" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="Foto" decoding="async" class="w-full h-full object-cover guest-lazy-img hover:scale-105 transition duration-300" />
            </div>`).join('')}
          </div>
        </div>`;
      case 'dresscode':
        return `<div class="inv-card text-center space-y-2.5">
          <div class="w-11 h-11 rounded-full mx-auto flex items-center justify-center text-lg" style="background: var(--inv-primary-light); color: var(--inv-primary);">👗</div>
          <div class="text-[10px] font-bold uppercase tracking-widest opacity-60">Código de Vestimenta</div>
          <h3 class="invitation-heading text-2xl font-bold">${escapeHtml(s.dressCodeTitle || '')}</h3>
          <p class="text-xs opacity-85 px-3.5 py-2.5 rounded-2xl" style="background: var(--inv-primary-light);">${escapeHtml(s.dressCodeNote || '')}</p>
        </div>`;
      case 'gifts':
        return `<div class="inv-card text-center space-y-3.5">
          <div class="w-11 h-11 rounded-full mx-auto flex items-center justify-center text-lg" style="background: var(--inv-primary-light); color: var(--inv-primary);">🎁</div>
          <h3 class="invitation-heading text-2xl font-bold">Mesa de Regalos</h3>
          <p class="text-xs opacity-80 leading-relaxed">${escapeHtml(s.giftText || '')}</p>
          <div class="p-4 rounded-2xl text-left space-y-2.5 border" style="background: var(--inv-bg); border-color: var(--inv-border);">
            <div class="flex items-center justify-between gap-2">
              <div>
                <div class="text-[10px] uppercase opacity-60 font-semibold">Alias Bancario / MP</div>
                <div class="text-xs font-bold font-mono">${escapeHtml(s.giftAlias || '')}</div>
              </div>
              <button onclick="window.app && app.copyToClipboard('${escapeHtml(s.giftAlias || '')}', 'Alias copiado al portapapeles')" class="px-3 py-1.5 rounded-xl text-[11px] font-semibold shadow-sm" style="background: var(--inv-primary); color: var(--inv-on-primary, #fff);">Copiar Alias</button>
            </div>
            <div class="flex items-center justify-between gap-2 pt-2 border-t" style="border-color: var(--inv-border);">
              <div class="overflow-hidden">
                <div class="text-[10px] uppercase opacity-60 font-semibold">CBU / CVU</div>
                <div class="text-xs font-mono truncate">${escapeHtml(s.giftCbu || '')}</div>
              </div>
              <button onclick="window.app && app.copyToClipboard('${escapeHtml(s.giftCbu || '')}', 'CBU copiado al portapapeles')" class="px-3 py-1.5 rounded-xl text-[11px] font-semibold shrink-0" style="background: var(--inv-primary-light); color: var(--inv-primary);">Copiar CBU</button>
            </div>
            <div class="text-[11px] opacity-75 pt-1">${escapeHtml(s.giftHolder || '')}</div>
          </div>
          ${s.giftCashNote ? `<div class="text-[11px] opacity-75">✉️ ${escapeHtml(s.giftCashNote)}</div>` : ''}
        </div>`;
      case 'rsvp':
        return `<div class="inv-card text-center space-y-4 border-2" style="border-color: var(--inv-primary);">
          <div class="w-12 h-12 rounded-full mx-auto flex items-center justify-center text-xl shadow-sm" style="background: var(--inv-primary); color: var(--inv-on-primary, #fff);">💌</div>
          <div>
            <div class="text-[10px] font-bold uppercase tracking-widest" style="color: var(--inv-primary);">Nos Encantaría Contar con Vos</div>
            <h3 class="invitation-heading text-2xl font-bold mt-0.5">Confirmación de Asistencia</h3>
            <p class="text-xs opacity-80 mt-1 leading-relaxed">Confirmá tus lugares, indicá el <strong>menú individual de cada integrante</strong> y sugerí tu <strong>canción favorita para bailar</strong>.</p>
          </div>
          <button onclick="window.app && app.openRsvpModal('${activeGuest && activeGuest.id ? escapeHtml(activeGuest.id) : ''}')" class="inv-btn-primary w-full py-3.5 text-sm font-bold">✨ Confirmar Asistencia y Menús</button>
        </div>`;
      default:
        return '';
    }
  };

  const blocksHtml = sections.filter(sec => sec && sec.enabled).map(sec => renderBlock(sec.id)).join('');
  const salonWaPhone = formatWhatsappPhone(s.salonWhatsapp);
  const salonFooterHtml = s.enableSalonBranding
    ? `<div class="mx-4 mt-8 mb-6 p-5 rounded-3xl border text-center space-y-3" style="background: var(--inv-surface); border-color: var(--inv-border);">
        <div class="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest" style="background: var(--inv-primary-light); color: var(--inv-primary);">🏛️ Celebración Realizada en</div>
        <h4 class="invitation-heading text-2xl font-bold">${escapeHtml(s.salonName || '')}</h4>
        <p class="text-xs opacity-75 leading-relaxed max-w-md mx-auto">${escapeHtml(s.salonSlogan || '')}</p>
        <div class="pt-1 flex justify-center">
          <a href="https://wa.me/${salonWaPhone}?text=${encodeURIComponent(`Hola ${s.salonName || ''}! Vi la invitación virtual de ${s.title || ''} y quería consultar por fechas disponibles para un evento.`)}" target="_blank" class="inv-btn-outline text-xs">💬 Consultar al Salón por WhatsApp</a>
        </div>
      </div>`
    : '';

  const overlayAlpha = Number(s.overlayOpacity ?? 42) / 100;
  const heroGradient =
    s.theme === 'carbon'
      ? `linear-gradient(to bottom, rgba(9,9,11,0.18) 0%, rgba(9,9,11,${overlayAlpha}) 62%, rgba(9,9,11,0.92) 100%)`
      : `linear-gradient(to bottom, rgba(45,32,24,0.12) 0%, rgba(45,32,24,${overlayAlpha}) 62%, rgba(38,26,20,0.82) 100%)`;

  return `<div class="guest-hero-section relative min-h-[440px] flex flex-col items-center justify-end text-center p-6 pb-12 overflow-hidden">
      <img id="guestHeroImg" src="${escapeHtml(s.coverImage || '')}" alt="${escapeHtml(s.title || '')}" decoding="async" fetchpriority="high" onerror="window.__retryImg && window.__retryImg(this)" class="absolute inset-0 w-full h-full object-cover transition-all duration-500" style="object-position: ${Number(s.focalX ?? 50)}% ${Number(s.focalY ?? 35)}%;" />
      <div class="absolute inset-0" style="background: ${heroGradient};"></div>
      <div class="relative z-10 max-w-md mx-auto text-[#fffdf9] space-y-3">
        <div class="inline-block px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] bg-white/20 backdrop-blur-md border border-white/30">${escapeHtml(s.badge || '')}</div>
        <h1 class="invitation-title-font text-5xl sm:text-6xl drop-shadow-md py-1 leading-tight">${escapeHtml(s.title || '')}</h1>
        <p class="text-xs sm:text-sm text-white/95 leading-relaxed font-normal">${escapeHtml(s.subtitle || '')}</p>
      </div>
    </div>
    ${guestPassBanner}
    <div class="guest-content-wrap px-4 py-6 space-y-5 max-w-xl mx-auto">
      ${blocksHtml}
    </div>
    ${salonFooterHtml}
    <footer class="text-center py-6 text-[11px] opacity-55 border-t" style="border-color: var(--inv-border);">
      Diseñado con cariño en <strong>InvitaStudio Atelier</strong>
    </footer>`;
}

function buildGuestHtmlDocument(htmlTemplate, rawState, activeGuest, injectedData, options = {}) {
  const { isStaticPages = false, publicBaseUrl = '' } = options;
  let html = String(htmlTemplate || '');
  const s = rawState || {
    theme: 'romantic',
    titleFont: 'Great Vibes',
    waxShape: 'classic-drops',
    badge: 'MIS 15 AÑOS',
    sealInitials: 'V',
    title: 'Valentina'
  };

  const inviteHeadline = activeGuest && activeGuest.name
    ? `💌 RECIBÍ TU INVITACIÓN — ${activeGuest.name}`
    : `💌 RECIBÍ TU INVITACIÓN — ${[s.badge, s.title].filter(Boolean).join(' • ')}`;
  const ogDesc = [
    activeGuest && activeGuest.name ? [s.badge, s.title].filter(Boolean).join(' • ') : '',
    s.dateDisplay ? `📅 ${s.dateDisplay}` : '',
    s.partyName ? `📍 ${s.partyName}` : '',
    'Tocá aquí para abrir el sobre y confirmar asistencia ✨'
  ]
    .filter(Boolean)
    .join(' • ');

  let ogImageUrl = '';
  const cov = String(s.coverImage || '').trim();
  if (cov.startsWith('http')) {
    ogImageUrl = cov;
  } else if (publicBaseUrl && cov.startsWith('./')) {
    ogImageUrl = `${publicBaseUrl.replace(/\/+$/, '')}/${cov.slice(2)}`;
  } else if (publicBaseUrl && cov.startsWith('/')) {
    try {
      ogImageUrl = `${new URL(publicBaseUrl).origin}${cov}`;
    } catch (e) {}
  }

  const ogTags = [
    `<title>${escapeHtml(inviteHeadline)}</title>`,
    `<meta name="description" content="${escapeHtml(ogDesc)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="💌 RECIBÍ TU INVITACIÓN" />`,
    `<meta property="og:title" content="${escapeHtml(inviteHeadline)}" />`,
    `<meta property="og:description" content="${escapeHtml(ogDesc)}" />`,
    publicBaseUrl ? `<meta property="og:url" content="${escapeHtml(publicBaseUrl)}" />` : '',
    ogImageUrl ? `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />` : '',
    `<meta name="twitter:card" content="${ogImageUrl ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${escapeHtml(inviteHeadline)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(ogDesc)}" />`,
    ogImageUrl ? `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />` : ''
  ]
    .filter(Boolean)
    .join('\n  ');

  html = html.replace(
    '<title>InvitaStudio Pro — Atelier de Invitaciones Virtuales, Catering & Gestión RSVP</title>',
    ogTags
  );

  const activeFontName = s.titleFont || 'Great Vibes';
  const activeFontFamily = FONT_FAMILIES[activeFontName] || "'Great Vibes', cursive";
  const encodedFont = encodeURIComponent(activeFontName).replace(/%20/g, '+');
  const activeFontLink = `<link href="https://fonts.googleapis.com/css2?family=${encodedFont}&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">`;
  html = html.replace('<!-- ACTIVE_FONT_INJECT -->', activeFontLink);

  try {
    const cssFile = path.join(ROOT_DIR, 'styles.css');
    const cssContent = fs.readFileSync(cssFile, 'utf8');
    html = html.replace('<link rel="stylesheet" href="styles.css" />', `<style>${cssContent}</style>`);
  } catch (e) {}

  const themeClass = `inv-theme-${s.theme || 'romantic'}`;
  html = html.replace(
    'id="phoneFrameContainer" class="phone-frame inv-theme-romantic"',
    `id="phoneFrameContainer" class="phone-frame ${themeClass} desktop-frame" style="--inv-font-title: ${activeFontFamily};"`
  );
  html = html.replace('id="envBadge"></div>', `id="envBadge">${escapeHtml(s.badge || '')}</div>`);
  html = html.replace('id="envTitle"></h1>', `id="envTitle">${escapeHtml(s.title || '')}</h1>`);

  const waxSvg = buildServerWaxSealSvg(s.sealInitials, s.badge, s.waxShape, activeFontFamily);
  html = html.replace(
    '<div id="waxSealSvgContainer" class="w-full h-full"></div>',
    `<div id="waxSealSvgContainer" class="w-full h-full">${waxSvg}</div>`
  );

  if (s.enableEnvelope === false) {
    html = html.replace(
      'id="envelopeOverlay" class="envelope-overlay"',
      'id="envelopeOverlay" class="envelope-overlay opened"'
    );
  }

  if (activeGuest) {
    html = html.replace('id="envGuestGreeting" class="hidden ', 'id="envGuestGreeting" class="');
    html = html.replace('id="envGuestName">Familia García</strong>', `id="envGuestName">${escapeHtml(activeGuest.name)}</strong>`);
    html = html.replace('id="envGuestMax">4</span>', `id="envGuestMax">${escapeHtml(activeGuest.maxPasses)}</span>`);
  }

  html = html.replace(
    '<!-- Renderizado dinámico desde app.js -->',
    buildServerInvitationHtml(s, activeGuest)
  );

  html = html.replace(
    '<body class="',
    `<body class="guest-standalone-mode guest-locked-mode ${themeClass} `
  );
  html = html.replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2\?family=Alex\+Brush[\s\S]*?>\s*/, '');
  html = html.replace(
    '<script src="https://cdn.tailwindcss.com"></script>',
    '<script async src="https://cdn.tailwindcss.com"></script>'
  );
  html = html.replace(
    '<script defer src="https://cdn.jsdelivr.net/npm/lucide@0.460.0/dist/umd/lucide.min.js"></script>',
    '<script async src="https://cdn.jsdelivr.net/npm/lucide@0.460.0/dist/umd/lucide.min.js" onload="if(window.lucide)lucide.createIcons()"></script>'
  );
  html = html.replace(
    '<script defer src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>',
    '<script async src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.3/dist/confetti.browser.min.js"></script>'
  );
  html = html.replace(
    '<script defer src="https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js"></script>',
    '<script async src="https://cdnjs.cloudflare.com/ajax/libs/qrious/4.0.2/qrious.min.js"></script>'
  );
  html = html.replace(/<script defer src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/qrcodejs\/1\.0\.0\/qrcode\.min\.js"><\/script>\s*/, '');
  html = html.replace(/<header class="studio-chrome[\s\S]*?<\/header>\s*/, '');
  html = html.replace(/<section id="panelEditor"[\s\S]*?<\/section>\s*(?=<!--\s*={10,}\s*VISTA 1B:)/, '');
  html = html.replace(/<section id="panelGuests"[\s\S]*?<\/section>\s*(?=<!--\s*={10,}\s*VISTA 3:)/, '');
  html = html.replace(/<section id="panelShare"[\s\S]*?<\/section>\s*/, '');
  html = html.replace(/<nav id="mobileBottomNav"[\s\S]*?<\/nav>\s*/, '');
  html = html.replace(/<div id="newGuestModal"[\s\S]*?(?=<!--\s*={10,}\s*MODAL 3:)/, '');
  html = html.replace(/<div id="bulkImportModal"[\s\S]*?(?=<!--\s*={10,}\s*MODAL 4:)/, '');

  const safeJson = JSON.stringify(injectedData).replace(/<\//g, '<\\/');
  const flagsPrefix = isStaticPages ? 'window.__STATIC_PAGES_MODE__ = true; ' : 'window.__GUEST_PATH_MODE__ = true; ';
  const appScriptTag = isStaticPages
    ? '<script defer src="../assets/app.js"></script>'
    : '<script defer src="/app.js"></script>';
  const scriptBlock = `<script>${flagsPrefix}window.__INITIAL_SERVER_DATA__ = ${safeJson};</script>\n  ${appScriptTag}`;

  if (html.includes('<script defer src="app.js"></script>')) {
    html = html.replace('<script defer src="app.js"></script>', scriptBlock);
  } else {
    html = html.replace('</head>', `${scriptBlock}\n</head>`);
  }

  return html;
}

function buildStaticPagesEvent(rawSlug, rawState, ghConfig) {
  const cleanSlug = slugifyText(rawSlug || (rawState && rawState.title) || 'evento');
  const username = String((ghConfig && ghConfig.username) || '').trim();
  const repo = sanitizeRepoName((ghConfig && ghConfig.repo) || 'invitaciones');

  fs.mkdirSync(DOCS_DIR, { recursive: true });
  fs.writeFileSync(path.join(DOCS_DIR, '.nojekyll'), '', 'utf8');

  const docsIndexFile = path.join(DOCS_DIR, 'index.html');
  if (!fs.existsSync(docsIndexFile)) {
    fs.writeFileSync(
      docsIndexFile,
      `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /><title>InvitaStudio Atelier</title></head><body style="margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#faf6f0;color:#3b302b;font-family:Georgia,serif;text-align:center;padding:24px;"><div><p style="font-size:12px;letter-spacing:0.25em;text-transform:uppercase;color:#b56752;">InvitaStudio Atelier</p><h1 style="font-size:28px;margin:8px 0;">Invitaciones Virtuales</h1><p style="font-size:14px;color:#7d6e65;font-family:sans-serif;">Abrí tu invitación desde el enlace personalizado o código QR recibido.</p></div></body></html>`,
      'utf8'
    );
  }

  const assetsDir = path.join(DOCS_DIR, 'assets');
  fs.mkdirSync(assetsDir, { recursive: true });
  fs.copyFileSync(path.join(ROOT_DIR, 'app.js'), path.join(assetsDir, 'app.js'));

  const eventDir = path.join(DOCS_DIR, cleanSlug);
  const mediaDir = path.join(eventDir, 'media');
  fs.mkdirSync(mediaDir, { recursive: true });

  // Limpiar archivos viejos de media/ para no dejar imágenes eliminadas en git
  try {
    for (const oldFile of fs.readdirSync(mediaDir)) {
      fs.unlinkSync(path.join(mediaDir, oldFile));
    }
  } catch (e) {}

  const staticState = JSON.parse(JSON.stringify(rawState || {}));
  staticState.eventSlug = cleanSlug;

  const exportDataImgToFile = (uri, prefix) => {
    if (typeof uri !== 'string' || !uri.startsWith('data:image/')) {
      return uri;
    }
    const parsed = parseDataImageUri(uri);
    if (!parsed) return uri;
    const hash8 = crypto.createHash('sha1').update(uri).digest('hex').slice(0, 8);
    const ext = parsed.mimeType.includes('webp')
      ? 'webp'
      : parsed.mimeType.includes('png')
      ? 'png'
      : 'jpg';
    const fileName = `${prefix}-${hash8}.${ext}`;
    fs.writeFileSync(path.join(mediaDir, fileName), parsed.buffer);
    return `./media/${fileName}`;
  };

  if (typeof staticState.coverImage === 'string') {
    staticState.coverImage = exportDataImgToFile(staticState.coverImage, 'cover');
  }
  if (Array.isArray(staticState.gallery)) {
    staticState.gallery = staticState.gallery.map((img, idx) =>
      exportDataImgToFile(img, `gallery-${idx}`)
    );
  }

  const cleanUser = username.replace(/^@/, '').trim();
  const publicUrl = cleanUser ? `https://${cleanUser.toLowerCase()}.github.io/${repo}/${cleanSlug}/` : '';
  staticState.githubPagesUrl = publicUrl;
  const cfgFull = loadGithubConfigSync();
  staticState.cloudSyncKey = computeCloudSyncKey(cleanSlug, cfgFull.syncSecret);

  const htmlTemplate = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
  const injectedData = {
    state: staticState,
    guests: [],
    updatedAt: Date.now()
  };

  const guestHtml = buildGuestHtmlDocument(htmlTemplate, staticState, null, injectedData, {
    isStaticPages: true,
    publicBaseUrl: publicUrl
  });
  fs.writeFileSync(path.join(eventDir, 'index.html'), guestHtml, 'utf8');

  const meta = {
    slug: cleanSlug,
    title: rawState && rawState.title ? rawState.title : cleanSlug,
    badge: rawState && rawState.badge ? rawState.badge : '',
    dateDisplay: rawState && rawState.dateDisplay ? rawState.dateDisplay : '',
    theme: rawState && rawState.theme ? rawState.theme : 'romantic',
    publicUrl,
    cloudSyncKey: staticState.cloudSyncKey,
    updatedAt: Date.now()
  };
  fs.writeFileSync(path.join(eventDir, 'meta.json'), JSON.stringify(meta, null, 2), 'utf8');

  return { slug: cleanSlug, publicUrl, meta };
}

function sendCompressed(req, res, statusCode, contentType, payload, cacheControl = 'no-store, no-cache, must-revalidate') {
  const buf = Buffer.isBuffer(payload) ? payload : Buffer.from(String(payload), 'utf8');
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const hostHdr = String(req.headers.host || '');
  const isLocalReq = hostHdr.startsWith('localhost') || hostHdr.startsWith('127.0.0.1');

  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Cache-Control': cacheControl,
    'Vary': 'Accept-Encoding',
    'Content-Type': contentType
  };

  const sendRaw = () => {
    if (res.writableEnded) return;
    res.writeHead(statusCode, { ...headers, 'Content-Length': buf.length });
    res.end(buf);
  };

  if (!isLocalReq && buf.length > 512 && buf.length <= 180 * 1024 && /text|javascript|json|svg/.test(contentType)) {
    if (acceptEncoding.includes('br')) {
      zlib.brotliCompress(
        buf,
        { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 4 } },
        (err, compressed) => {
          if (err || !compressed || res.writableEnded) return sendRaw();
          res.writeHead(statusCode, {
            ...headers,
            'Content-Encoding': 'br',
            'Content-Length': compressed.length
          });
          res.end(compressed);
        }
      );
      return;
    }
    if (acceptEncoding.includes('gzip')) {
      zlib.gzip(buf, { level: 5 }, (err, compressed) => {
        if (err || !compressed || res.writableEnded) return sendRaw();
        res.writeHead(statusCode, {
          ...headers,
          'Content-Encoding': 'gzip',
          'Content-Length': compressed.length
        });
        res.end(compressed);
      });
      return;
    }
  }

  sendRaw();
}

function getCachedStaticAsset(filePath) {
  const stats = fs.statSync(filePath);
  const cached = staticCache.get(filePath);
  if (cached && cached.mtimeMs === stats.mtimeMs) {
    return cached;
  }
  const raw = fs.readFileSync(filePath);
  const br = zlib.brotliCompressSync(raw, {
    params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 }
  });
  const gzip = zlib.gzipSync(raw, { level: 6 });
  const entry = { mtimeMs: stats.mtimeMs, raw, br, gzip };
  staticCache.set(filePath, entry);
  return entry;
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost:8080'}`);
  const pathname = decodeURIComponent(parsedUrl.pathname);

  // Endpoint 1: Información de red (LAN IP + URL Pública HTTPS para QR)
  if (pathname === '/api/info' && req.method === 'GET') {
    const lanIp = getLocalLanIp();
    const lanUrl = `http://${lanIp}:${PORT}`;
    sendCompressed(
      req,
      res,
      200,
      'application/json; charset=utf-8',
      JSON.stringify({
        ok: true,
        port: PORT,
        lanIp,
        lanUrl,
        publicUrl: publicTunnelUrl || '',
        tunnelProvider: tunnelProvider || '',
        updatedAt: cachedData.updatedAt || 0,
        bestQrBaseUrl: publicTunnelUrl || lanUrl
      })
    );
    return;
  }

  // Endpoint 1B: Lista ligera de invitados (~500 bytes, sin base64)
  if (pathname === '/api/guests' && req.method === 'GET') {
    sendCompressed(
      req,
      res,
      200,
      'application/json; charset=utf-8',
      JSON.stringify({
        ok: true,
        guests: Array.isArray(cachedData.guests) ? cachedData.guests : [],
        updatedAt: cachedData.updatedAt || 0
      })
    );
    return;
  }

  // Endpoint 2: Obtener el estado actual del evento e invitados
  if (pathname === '/api/state' && req.method === 'GET') {
    const isGuestStateReq = parsedUrl.searchParams.get('mode') === 'guest';
    const responseData = isGuestStateReq ? buildGuestSafeData(cachedData, parsedUrl) : cachedData;
    sendCompressed(req, res, 200, 'application/json; charset=utf-8', JSON.stringify(responseData));
    return;
  }

  // Endpoint 2B: Medios binarios inmutables por hash de contenido (HTTP/2 + ETag)
  const hashMediaMatch = pathname.match(/^\/api\/media\/img\/([a-f0-9]{16,40})\.(webp|jpg|jpeg|png)$/i);
  if (hashMediaMatch && req.method === 'GET') {
    const hash = hashMediaMatch[1].toLowerCase();
    const entry = mediaByHash.get(hash);
    if (!entry) {
      res.writeHead(404);
      res.end('Imagen no encontrada');
      return;
    }
    const etag = `"${hash}"`;
    if (req.headers['if-none-match'] === etag) {
      res.writeHead(304, {
        ETag: etag,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Access-Control-Allow-Origin': '*'
      });
      res.end();
      return;
    }
    res.writeHead(200, {
      'Content-Type': entry.mimeType,
      'Content-Length': entry.buffer.length,
      ETag: etag,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Access-Control-Allow-Origin': '*'
    });
    res.end(entry.buffer);
    return;
  }

  // Fallbacks compatibles por índice (portada y galería)
  if (pathname === '/api/media/cover' && req.method === 'GET') {
    const src = (cachedData && cachedData.state && cachedData.state.coverImage) || '';
    serveCachedDataImage(res, 'cover', src);
    return;
  }

  const galleryMediaMatch = pathname.match(/^\/api\/media\/gallery\/(\d+)$/);
  if (galleryMediaMatch && req.method === 'GET') {
    const idx = parseInt(galleryMediaMatch[1], 10);
    const gallery = cachedData && cachedData.state && Array.isArray(cachedData.state.gallery)
      ? cachedData.state.gallery
      : [];
    const src = gallery[idx] || '';
    serveCachedDataImage(res, `gallery:${idx}`, src);
    return;
  }

  // Endpoint 2C: Renovar túnel HTTPS público bajo demanda
  if (pathname === '/api/tunnel/reconnect' && req.method === 'POST') {
    publicTunnelUrl = '';
    tunnelProvider = '';
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      sendCompressed(
        req,
        res,
        200,
        'application/json; charset=utf-8',
        JSON.stringify({
          ok: Boolean(publicTunnelUrl),
          publicUrl: publicTunnelUrl || '',
          tunnelProvider: tunnelProvider || ''
        })
      );
    };
    const onReady = () => {
      clearTimeout(timer);
      finish();
    };
    const timer = setTimeout(() => {
      tunnelWaiters = tunnelWaiters.filter(fn => fn !== onReady);
      finish();
    }, 9000);
    tunnelWaiters.push(onReady);
    startPublicHttpsTunnel();
    return;
  }

  // Endpoint 3A: Guardar confirmación individual (RSVP) desde el celular de un invitado sin pisar ni exponer la lista completa
  if (pathname === '/api/rsvp' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 2 * 1024 * 1024) {
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        const incoming = body ? JSON.parse(body) : {};
        const guest = incoming && incoming.guest;
        const guestName = guest && typeof guest === 'object' ? String(guest.name || '').trim() : '';
        if (!guest || typeof guest !== 'object' || !guestName) {
          sendCompressed(
            req,
            res,
            400,
            'application/json; charset=utf-8',
            JSON.stringify({ ok: false, error: 'Nombre del invitado requerido' })
          );
          return;
        }
        if (!Array.isArray(cachedData.guests)) cachedData.guests = [];
        const lowerName = guestName.toLowerCase();
        const existingIdx = cachedData.guests.findIndex(
          x => x && ((guest.id && x.id === guest.id) || (x.name && x.name.toLowerCase() === lowerName))
        );
        let savedRecord;
        if (existingIdx >= 0) {
          const existing = cachedData.guests[existingIdx];
          savedRecord = {
            ...existing,
            name: guestName,
            status: guest.status || existing.status || 'confirmed',
            maxPasses: guest.maxPasses || existing.maxPasses || 1,
            adults: Number(guest.adults ?? existing.adults ?? 0),
            kids: Number(guest.kids ?? existing.kids ?? 0),
            attendeesDiet: Array.isArray(guest.attendeesDiet) ? guest.attendeesDiet : existing.attendeesDiet || [],
            phone: guest.phone || existing.phone || '',
            song: guest.song || existing.song || '',
            message: guest.message ?? '',
            table: existing.table || guest.table || 'Por asignar',
            submittedAt: Number(guest.submittedAt || existing.submittedAt || Date.now()),
            updatedAt: 'Recién'
          };
          cachedData.guests[existingIdx] = savedRecord;
        } else {
          const nowTs = Date.now();
          savedRecord = {
            ...guest,
            id: guest.id || 'g_' + nowTs,
            name: guestName,
            table: guest.table || 'Por asignar',
            submittedAt: Number(guest.submittedAt || nowTs),
            updatedAt: 'Recién'
          };
          cachedData.guests.unshift(savedRecord);
        }
        cachedData.updatedAt = Date.now();
        saveStateToDiskAsync();
        sendCompressed(
          req,
          res,
          200,
          'application/json; charset=utf-8',
          JSON.stringify({ ok: true, guest: savedRecord, updatedAt: cachedData.updatedAt })
        );
      } catch (e) {
        sendCompressed(req, res, 400, 'application/json; charset=utf-8', JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  // Endpoint 3A-2: Sincronizar manualmente confirmaciones enviadas desde GitHub Pages
  if (pathname === '/api/guests/sync-cloud' && req.method === 'POST') {
    syncCloudRsvpsOnce()
      .then(result => {
        sendCompressed(
          req,
          res,
          200,
          'application/json; charset=utf-8',
          JSON.stringify({
            ok: true,
            imported: (result && result.imported) || 0,
            guests: Array.isArray(cachedData.guests) ? cachedData.guests : [],
            updatedAt: cachedData.updatedAt || 0
          })
        );
      })
      .catch(err => {
        sendCompressed(
          req,
          res,
          500,
          'application/json; charset=utf-8',
          JSON.stringify({ ok: false, error: err.message })
        );
      });
    return;
  }

  // Endpoint 3A-3: Borrar un invitado y evitar que reaparezca desde la nube
  if (pathname === '/api/guests/delete' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 64 * 1024) req.destroy();
    });
    req.on('end', () => {
      try {
        const incoming = body ? JSON.parse(body) : {};
        const targetId = String(incoming.id || '').trim();
        const targetName = String(incoming.name || '').trim();
        const lowerName = targetName.toLowerCase();
        const now = Date.now();
        if (!Array.isArray(cachedData.guests)) cachedData.guests = [];
        cachedData.guests = cachedData.guests.filter(g => {
          if (!g) return false;
          if (targetId && g.id === targetId) return false;
          if (!targetId && lowerName && g.name && g.name.toLowerCase() === lowerName) return false;
          return true;
        });
        if (!cachedData.deletedRsvps || typeof cachedData.deletedRsvps !== 'object') {
          cachedData.deletedRsvps = {};
        }
        if (targetId) cachedData.deletedRsvps[targetId] = now;
        if (lowerName) cachedData.deletedRsvps[`name:${lowerName}`] = now;
        cachedData.updatedAt = now;
        saveStateToDiskAsync();

        const cloudKey = ensureActiveCloudSyncKey();
        if (cloudKey) {
          fetchCloudRsvpDoc(cloudKey).then(doc => {
            if (doc && Array.isArray(doc.rsvps)) {
              const filtered = doc.rsvps.filter(g => {
                if (!g) return false;
                if (targetId && g.id === targetId) return false;
                if (lowerName && g.name && String(g.name).trim().toLowerCase() === lowerName) return false;
                return true;
              });
              pushCloudRsvpDoc(cloudKey, {
                updatedAt: now,
                clearedAt: Number(doc.clearedAt || 0),
                rsvps: filtered
              });
            }
          });
        }

        sendCompressed(
          req,
          res,
          200,
          'application/json; charset=utf-8',
          JSON.stringify({ ok: true, guests: cachedData.guests, updatedAt: cachedData.updatedAt })
        );
      } catch (e) {
        sendCompressed(req, res, 400, 'application/json; charset=utf-8', JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  // Endpoint 3A-4: Vaciar lista de invitados y limpiar también la nube de esta fiesta
  if (pathname === '/api/guests/clear' && req.method === 'POST') {
    const now = Date.now();
    cachedData.guests = [];
    cachedData.clearedAt = now;
    cachedData.deletedRsvps = {};
    cachedData.updatedAt = now;
    saveStateToDiskAsync();

    const cloudKey = ensureActiveCloudSyncKey();
    pushCloudRsvpDoc(cloudKey, { updatedAt: now, clearedAt: now, rsvps: [] }).finally(() => {
      sendCompressed(
        req,
        res,
        200,
        'application/json; charset=utf-8',
        JSON.stringify({ ok: true, guests: [], updatedAt: cachedData.updatedAt })
      );
    });
    return;
  }

  // Endpoint 3: Guardar / sincronizar estado desde el Estudio
  if (pathname === '/api/state' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 25 * 1024 * 1024) {
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        const incoming = JSON.parse(body);
        if (incoming.state) {
          if (typeof incoming.state.coverImage === 'string') {
            if (mediaUriByPath.has(incoming.state.coverImage)) {
              incoming.state.coverImage = mediaUriByPath.get(incoming.state.coverImage);
            } else if (
              incoming.state.coverImage.startsWith('/api/media/cover') &&
              cachedData.state &&
              cachedData.state.coverImage
            ) {
              incoming.state.coverImage = cachedData.state.coverImage;
            }
          }
          if (Array.isArray(incoming.state.gallery)) {
            incoming.state.gallery = incoming.state.gallery.map(item => {
              if (typeof item === 'string') {
                if (mediaUriByPath.has(item)) {
                  return mediaUriByPath.get(item);
                }
                const m = item.match(/^\/api\/media\/gallery\/(\d+)/);
                if (m && cachedData.state && Array.isArray(cachedData.state.gallery)) {
                  const origIdx = parseInt(m[1], 10);
                  if (cachedData.state.gallery[origIdx]) {
                    return cachedData.state.gallery[origIdx];
                  }
                }
              }
              return item;
            });
          }
          if (!incoming.state.githubPagesUrl) {
            const nextSlug = slugifyText(incoming.state.eventSlug || incoming.state.title);
            const prevSlug = cachedData.state
              ? slugifyText(cachedData.state.eventSlug || cachedData.state.title)
              : nextSlug;
            const metaPath = path.join(DOCS_DIR, nextSlug, 'meta.json');
            if (prevSlug === nextSlug && fs.existsSync(metaPath)) {
              if (cachedData.state && cachedData.state.githubPagesUrl) {
                incoming.state.githubPagesUrl = cachedData.state.githubPagesUrl;
              } else {
                try {
                  const m = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
                  if (m && m.publicUrl) incoming.state.githubPagesUrl = m.publicUrl;
                } catch (e) {}
              }
            }
          }
          incoming.state.cloudSyncKey = computeCloudSyncKey(
            incoming.state.eventSlug || incoming.state.title,
            loadGithubConfigSync().syncSecret
          );
          cachedData.state = incoming.state;
          mediaCache.clear();
          warmMediaStore(cachedData.state);
        }
        if (Array.isArray(incoming.guests)) {
          if (incoming.isStudio === true || Boolean(incoming.state)) {
            cachedData.guests = incoming.guests;
          } else {
            const demoIds = new Set(['g1', 'g2', 'g3', 'g4', 'g5', 'g6']);
            if (!Array.isArray(cachedData.guests)) cachedData.guests = [];
            for (const g of incoming.guests) {
              if (!g || typeof g !== 'object' || demoIds.has(g.id) || !String(g.name || '').trim()) continue;
              const lowerName = String(g.name).trim().toLowerCase();
              const idx = cachedData.guests.findIndex(
                x => x && ((g.id && x.id === g.id) || (x.name && x.name.toLowerCase() === lowerName))
              );
              if (idx >= 0) {
                cachedData.guests[idx] = { ...cachedData.guests[idx], ...g, id: cachedData.guests[idx].id };
              } else {
                cachedData.guests.unshift(g);
              }
            }
          }
        }
        cachedData.updatedAt = Date.now();
        saveStateToDiskAsync();
        sendCompressed(
          req,
          res,
          200,
          'application/json; charset=utf-8',
          JSON.stringify({ ok: true, updatedAt: cachedData.updatedAt })
        );
      } catch (e) {
        sendCompressed(req, res, 400, 'application/json; charset=utf-8', JSON.stringify({ ok: false, error: e.message }));
      }
    });
    return;
  }

  // Endpoint 3B: Acortador de enlace público (is.gd / TinyURL) para compartir en WhatsApp
  if (pathname === '/api/shorten' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 64 * 1024) req.destroy();
    });
    req.on('end', async () => {
      const httpsGetText = (endpointUrl, timeoutMs = 6000) =>
        new Promise((resolve, reject) => {
          const r = https.get(endpointUrl, { timeout: timeoutMs }, resp => {
            let out = '';
            resp.on('data', d => {
              out += d;
            });
            resp.on('end', () => {
              if (resp.statusCode >= 200 && resp.statusCode < 300) {
                resolve(out.trim());
              } else {
                reject(new Error(`HTTP ${resp.statusCode}`));
              }
            });
          });
          r.on('timeout', () => r.destroy(new Error('Tiempo de espera agotado')));
          r.on('error', reject);
        });

      try {
        const incoming = body ? JSON.parse(body) : {};
        const targetUrl = String((incoming && incoming.url) || '').trim();
        let parsedTarget;
        try {
          parsedTarget = new URL(targetUrl);
        } catch (e) {
          parsedTarget = null;
        }
        const host = parsedTarget ? parsedTarget.hostname.toLowerCase() : '';
        const isPrivate =
          !parsedTarget ||
          !['http:', 'https:'].includes(parsedTarget.protocol) ||
          host === 'localhost' ||
          host === '127.0.0.1' ||
          host === '0.0.0.0' ||
          host.startsWith('192.168.') ||
          host.startsWith('10.') ||
          /^172\.(1[6-9]|2\d|3[01])\./.test(host);

        if (isPrivate) {
          sendCompressed(
            req,
            res,
            400,
            'application/json; charset=utf-8',
            JSON.stringify({
              ok: false,
              error: 'Publicá en GitHub Pages o usá un enlace público para acortarlo'
            })
          );
          return;
        }

        let shortUrl = '';
        try {
          const res1 = await httpsGetText(
            `https://is.gd/create.php?format=simple&url=${encodeURIComponent(targetUrl)}`,
            6000
          );
          if (/^https?:\/\//i.test(res1)) shortUrl = res1;
        } catch (e) {}

        if (!shortUrl) {
          try {
            const res2 = await httpsGetText(
              `https://tinyurl.com/api-create.php?url=${encodeURIComponent(targetUrl)}`,
              6000
            );
            if (/^https?:\/\//i.test(res2)) shortUrl = res2;
          } catch (e) {}
        }

        if (!shortUrl) {
          sendCompressed(
            req,
            res,
            502,
            'application/json; charset=utf-8',
            JSON.stringify({ ok: false, error: 'No se pudo acortar el enlace en este momento' })
          );
          return;
        }

        sendCompressed(
          req,
          res,
          200,
          'application/json; charset=utf-8',
          JSON.stringify({ ok: true, shortUrl })
        );
      } catch (e) {
        sendCompressed(
          req,
          res,
          400,
          'application/json; charset=utf-8',
          JSON.stringify({ ok: false, error: e.message })
        );
      }
    });
    return;
  }

  // Endpoint 4: Estado y configuración de Git / GitHub Pages
  if (pathname === '/api/github/status' && req.method === 'GET') {
    resolveGithubStatusInfo()
      .then(info => {
        sendCompressed(
          req,
          res,
          200,
          'application/json; charset=utf-8',
          JSON.stringify({ ok: true, ...info })
        );
      })
      .catch(err => {
        sendCompressed(
          req,
          res,
          500,
          'application/json; charset=utf-8',
          JSON.stringify({ ok: false, error: err.message })
        );
      });
    return;
  }

  // Endpoint 5: Construir carpeta estática docs/<slug>/ y hacer commit/push en Git
  if (pathname === '/api/github/publish' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 2 * 1024 * 1024) req.destroy();
    });
    req.on('end', async () => {
      try {
        const incoming = body ? JSON.parse(body) : {};
        const prevCfg = loadGithubConfigSync();
        const username = String(incoming.username ?? prevCfg.username ?? '').replace(/^@/, '').trim();
        const repo = sanitizeRepoName(incoming.repo ?? prevCfg.repo ?? 'invitaciones');
        const slugInput = incoming.slug || (cachedData.state && (cachedData.state.eventSlug || cachedData.state.title)) || 'evento';

        if (!username) {
          sendCompressed(
            req,
            res,
            400,
            'application/json; charset=utf-8',
            JSON.stringify({ ok: false, error: 'Ingresá tu usuario de GitHub primero.' })
          );
          return;
        }

        const cfg = { ...prevCfg, username, repo };
        saveGithubConfigSync(cfg);

        const activeState = cachedData && cachedData.state ? cachedData.state : {};
        const buildRes = buildStaticPagesEvent(slugInput, activeState, cfg);

        if (cachedData && cachedData.state) {
          cachedData.state.eventSlug = buildRes.slug;
          cachedData.state.githubPagesUrl = buildRes.publicUrl;
          cachedData.updatedAt = Date.now();
          saveStateToDiskAsync();
        }

        const gitAvailable = (await runGit(['--version'], 5000)).code === 0;
        let pushed = false;
        let needsInitialPublish = false;
        let needsDesktopPush = false;
        let pushError = '';

        if (gitAvailable) {
          if (!fs.existsSync(path.join(ROOT_DIR, '.git'))) {
            const initRes = await runGit(['init', '-b', 'main'], 8000);
            if (initRes.code !== 0) {
              await runGit(['init'], 8000);
              await runGit(['branch', '-M', 'main'], 5000);
            }
          }
          await runGit(
            ['add', '--', '.gitignore', 'docs', 'index.html', 'app.js', 'styles.css', 'server.js', 'Iniciar_InvitaStudio_QR.bat'],
            15000
          );
          const statusRes = await runGit(['status', '--porcelain'], 8000);
          if (statusRes.stdout) {
            await runGit(['commit', '-m', `Publicar invitacion: ${buildRes.slug}`], 15000);
          }

          const remRes = await runGit(['remote', 'get-url', 'origin'], 5000);
          if (remRes.code === 0 && remRes.stdout) {
            const pushRes = await runGit(['push', '-u', 'origin', 'main'], 35000);
            if (pushRes.code === 0) {
              pushed = true;
            } else {
              needsDesktopPush = true;
              pushError = pushRes.stderr || pushRes.stdout || 'No se pudo completar git push automáticamente.';
            }
          } else {
            needsInitialPublish = true;
            needsDesktopPush = true;
          }
        } else {
          needsInitialPublish = true;
          needsDesktopPush = true;
        }

        sendCompressed(
          req,
          res,
          200,
          'application/json; charset=utf-8',
          JSON.stringify({
            ok: true,
            built: true,
            pushed,
            needsInitialPublish,
            needsDesktopPush,
            pushError,
            slug: buildRes.slug,
            publicUrl: buildRes.publicUrl,
            localPreviewUrl: `/docs/${buildRes.slug}/`,
            publishedEvents: listPublishedEvents(),
            updatedAt: cachedData.updatedAt
          })
        );
      } catch (e) {
        sendCompressed(
          req,
          res,
          500,
          'application/json; charset=utf-8',
          JSON.stringify({ ok: false, error: e.message })
        );
      }
    });
    return;
  }

  // Endpoint 6: Abrir GitHub Desktop directamente en esta carpeta
  if (pathname === '/api/github/open-desktop' && req.method === 'POST') {
    const exe = findGitHubDesktopExe();
    if (!exe) {
      sendCompressed(
        req,
        res,
        404,
        'application/json; charset=utf-8',
        JSON.stringify({ ok: false, error: 'GitHub Desktop no encontrado.' })
      );
      return;
    }
    try {
      const child = spawn(exe, ['--open-repo', ROOT_DIR], {
        detached: true,
        stdio: 'ignore',
        windowsHide: false
      });
      child.unref();
      sendCompressed(req, res, 200, 'application/json; charset=utf-8', JSON.stringify({ ok: true }));
    } catch (e) {
      sendCompressed(req, res, 500, 'application/json; charset=utf-8', JSON.stringify({ ok: false, error: e.message }));
    }
    return;
  }

  // Endpoint 7: Eliminar una carpeta de fiesta ya publicada de /docs/<slug>
  if (pathname === '/api/github/delete-event' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 65536) req.destroy();
    });
    req.on('end', async () => {
      try {
        const incoming = body ? JSON.parse(body) : {};
        const slug = String(incoming.slug || '').trim();
        if (!/^[a-z0-9-]+$/.test(slug) || slug === 'assets') {
          sendCompressed(
            req,
            res,
            400,
            'application/json; charset=utf-8',
            JSON.stringify({ ok: false, error: 'Slug inválido' })
          );
          return;
        }
        const targetDir = path.join(DOCS_DIR, slug);
        if (targetDir.startsWith(DOCS_DIR) && fs.existsSync(targetDir)) {
          fs.rmSync(targetDir, { recursive: true, force: true });
        }
        if (cachedData && cachedData.state && cachedData.state.eventSlug === slug) {
          cachedData.state.eventSlug = '';
          cachedData.state.githubPagesUrl = '';
          cachedData.updatedAt = Date.now();
          saveStateToDiskAsync();
        }
        if (fs.existsSync(path.join(ROOT_DIR, '.git'))) {
          await runGit(['add', '--', 'docs'], 10000);
          const statusRes = await runGit(['status', '--porcelain'], 5000);
          if (statusRes.stdout) {
            await runGit(['commit', '-m', `Quitar invitacion: ${slug}`], 10000);
          }
        }
        sendCompressed(
          req,
          res,
          200,
          'application/json; charset=utf-8',
          JSON.stringify({ ok: true, publishedEvents: listPublishedEvents() })
        );
      } catch (e) {
        sendCompressed(
          req,
          res,
          500,
          'application/json; charset=utf-8',
          JSON.stringify({ ok: false, error: e.message })
        );
      }
    });
    return;
  }

  // Servir archivos estáticos generados en /docs/* (simulando GitHub Pages exactamente)
  if (pathname === '/docs' || pathname.startsWith('/docs/')) {
    const relDocPath = pathname === '/docs' ? '/' : pathname.slice('/docs'.length);
    const docTarget = path.join(DOCS_DIR, relDocPath);
    if (!docTarget.startsWith(DOCS_DIR)) {
      res.writeHead(403);
      res.end('Acceso denegado');
      return;
    }
    fs.stat(docTarget, (docErr, docStats) => {
      if (docErr) {
        res.writeHead(404);
        res.end('Archivo estático no encontrado');
        return;
      }
      if (docStats.isDirectory()) {
        if (!pathname.endsWith('/')) {
          res.writeHead(302, { Location: `${pathname}/${parsedUrl.search || ''}` });
          res.end();
          return;
        }
        const dirIndex = path.join(docTarget, 'index.html');
        fs.readFile(dirIndex, (idxErr, content) => {
          if (idxErr) {
            res.writeHead(404);
            res.end('index.html no encontrado');
            return;
          }
          sendCompressed(req, res, 200, 'text/html; charset=utf-8', content, 'no-store, no-cache, must-revalidate');
        });
        return;
      }
      const extDoc = path.extname(docTarget).toLowerCase();
      const mimeDoc = MIME_TYPES[extDoc] || 'application/octet-stream';
      fs.readFile(docTarget, (readDocErr, content) => {
        if (readDocErr) {
          res.writeHead(500);
          res.end('Error leyendo archivo estático');
          return;
        }
        if (extDoc === '.webp' || extDoc === '.png' || extDoc === '.jpg' || extDoc === '.jpeg') {
          res.writeHead(200, {
            'Content-Type': mimeDoc,
            'Content-Length': content.length,
            'Cache-Control': 'public, max-age=3600',
            'Access-Control-Allow-Origin': '*'
          });
          res.end(content);
          return;
        }
        const cacheHdr = extDoc === '.html' ? 'no-store, no-cache, must-revalidate' : 'public, max-age=300';
        sendCompressed(req, res, 200, mimeDoc, content, cacheHdr);
      });
    });
    return;
  }

  // Servir archivos estáticos de la aplicación
  const cleanTrimmedPath = pathname.replace(/\/+$/, '');
  const isCleanGuestRoute =
    cleanTrimmedPath.length > 1 &&
    /^\/[a-z0-9-]+$/i.test(cleanTrimmedPath) &&
    !fs.existsSync(path.join(ROOT_DIR, cleanTrimmedPath));
  let safePath = pathname === '/' || isCleanGuestRoute ? '/index.html' : pathname;
  const filePath = path.join(ROOT_DIR, safePath);

  if (!filePath.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    res.end('Acceso denegado');
    return;
  }

  const serveHtmlWithInitialData = htmlBuffer => {
    const rawHtml = htmlBuffer.toString('utf8');
    const isGuestReq = Boolean(
      isCleanGuestRoute ||
      parsedUrl.searchParams.get('mode') === 'guest' ||
      parsedUrl.searchParams.get('gid') ||
      parsedUrl.searchParams.get('guest')
    );

    const payloadToInject = isGuestReq ? buildGuestSafeData(cachedData, parsedUrl) : cachedData;
    const s = (payloadToInject && payloadToInject.state) || {
      theme: 'romantic',
      titleFont: 'Great Vibes',
      waxShape: 'classic-drops',
      badge: 'MIS 15 AÑOS',
      sealInitials: 'V',
      title: 'Valentina'
    };

    if (isGuestReq) {
      const gid = parsedUrl.searchParams.get('gid');
      const guestNameParam = parsedUrl.searchParams.get('guest');
      const maxParam = parseInt(parsedUrl.searchParams.get('max') || '0', 10);
      const tblParam = parsedUrl.searchParams.get('tbl') || '';
      const guestList = Array.isArray(cachedData && cachedData.guests) ? cachedData.guests : [];
      let activeGuest = null;
      if (gid) {
        activeGuest = guestList.find(g => g.id === gid) || null;
      }
      if (!activeGuest && guestNameParam) {
        activeGuest =
          guestList.find(g => g.name && g.name.toLowerCase() === guestNameParam.toLowerCase()) ||
          { id: '', name: guestNameParam, maxPasses: maxParam || 2, table: tblParam };
      }

      const publicBaseUrl = publicTunnelUrl
        ? `${publicTunnelUrl.replace(/\/+$/, '')}${pathname}`
        : `http://${req.headers.host || 'localhost:8080'}${pathname}`;
      const guestHtml = buildGuestHtmlDocument(rawHtml, s, activeGuest, payloadToInject, {
        isStaticPages: false,
        publicBaseUrl
      });
      sendCompressed(req, res, 200, 'text/html; charset=utf-8', guestHtml, 'no-store, no-cache, must-revalidate');
      return;
    }

    let html = rawHtml;
    const activeFontName = s.titleFont || 'Great Vibes';
    const activeFontFamily = FONT_FAMILIES[activeFontName] || "'Great Vibes', cursive";
    const encodedFont = encodeURIComponent(activeFontName).replace(/%20/g, '+');
    const activeFontLink = `<link href="https://fonts.googleapis.com/css2?family=${encodedFont}&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">`;
    html = html.replace('<!-- ACTIVE_FONT_INJECT -->', activeFontLink);

    try {
      const cssFile = path.join(ROOT_DIR, 'styles.css');
      const cssContent = fs.readFileSync(cssFile, 'utf8');
      html = html.replace('<link rel="stylesheet" href="styles.css" />', `<style>${cssContent}</style>`);
    } catch (e) {}

    const themeClass = `inv-theme-${s.theme || 'romantic'}`;
    html = html.replace(
      'id="phoneFrameContainer" class="phone-frame inv-theme-romantic"',
      `id="phoneFrameContainer" class="phone-frame ${themeClass}" style="--inv-font-title: ${activeFontFamily};"`
    );
    html = html.replace('id="envBadge"></div>', `id="envBadge">${escapeHtml(s.badge || '')}</div>`);
    html = html.replace('id="envTitle"></h1>', `id="envTitle">${escapeHtml(s.title || '')}</h1>`);

    const waxSvg = buildServerWaxSealSvg(s.sealInitials, s.badge, s.waxShape, activeFontFamily);
    html = html.replace(
      '<div id="waxSealSvgContainer" class="w-full h-full"></div>',
      `<div id="waxSealSvgContainer" class="w-full h-full">${waxSvg}</div>`
    );

    if (s.enableEnvelope === false) {
      html = html.replace(
        'id="envelopeOverlay" class="envelope-overlay"',
        'id="envelopeOverlay" class="envelope-overlay opened"'
      );
    }

    const safeJson = JSON.stringify(payloadToInject).replace(/<\//g, '<\\/');
    const scriptTag = `<script>window.__INITIAL_SERVER_DATA__ = ${safeJson};</script>`;
    if (html.includes('<script defer src="app.js"></script>')) {
      html = html.replace(
        '<script defer src="app.js"></script>',
        `${scriptTag}\n  <script defer src="app.js"></script>`
      );
    } else {
      html = html.replace('</head>', `${scriptTag}\n</head>`);
    }

    sendCompressed(req, res, 200, 'text/html; charset=utf-8', html, 'no-store, no-cache, must-revalidate');
  };

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      const indexFile = path.join(ROOT_DIR, 'index.html');
      fs.readFile(indexFile, (errIdx, content) => {
        if (errIdx) {
          res.writeHead(404);
          res.end('Archivo no encontrado');
          return;
        }
        serveHtmlWithInitialData(content);
      });
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    if (ext === '.html') {
      fs.readFile(filePath, (readErr, content) => {
        if (readErr) {
          res.writeHead(500);
          res.end('Error interno leyendo el archivo');
          return;
        }
        serveHtmlWithInitialData(content);
      });
      return;
    }

    // Servir JS/CSS desde caché en memoria pre-comprimido (Brotli/Gzip)
    if (ext === '.js' || ext === '.css') {
      try {
        const entry = getCachedStaticAsset(filePath);
        const acceptEncoding = String(req.headers['accept-encoding'] || '');
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Cache-Control', 'public, max-age=300');
        res.setHeader('Vary', 'Accept-Encoding');

        if (acceptEncoding.includes('br')) {
          res.writeHead(200, {
            'Content-Type': contentType,
            'Content-Encoding': 'br',
            'Content-Length': entry.br.length
          });
          res.end(entry.br);
          return;
        }
        if (acceptEncoding.includes('gzip')) {
          res.writeHead(200, {
            'Content-Type': contentType,
            'Content-Encoding': 'gzip',
            'Content-Length': entry.gzip.length
          });
          res.end(entry.gzip);
          return;
        }
        res.writeHead(200, {
          'Content-Type': contentType,
          'Content-Length': entry.raw.length
        });
        res.end(entry.raw);
        return;
      } catch (e) {
        // Fallback a lectura normal
      }
    }

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500);
        res.end('Error interno leyendo el archivo');
        return;
      }
      sendCompressed(req, res, 200, contentType, content, 'public, max-age=3600');
    });
  });
});

function resolveTunnelWaiters() {
  const waiters = tunnelWaiters.splice(0, tunnelWaiters.length);
  waiters.forEach(fn => {
    try {
      fn();
    } catch (e) {}
  });
}

function cleanupTunnel() {
  if (tunnelReconnectTimer) {
    clearTimeout(tunnelReconnectTimer);
    tunnelReconnectTimer = null;
  }
  if (tunnelStartupTimer) {
    clearTimeout(tunnelStartupTimer);
    tunnelStartupTimer = null;
  }
  if (activeTunnelProc) {
    const proc = activeTunnelProc;
    activeTunnelProc = null;
    try {
      proc.removeAllListeners('close');
      proc.removeAllListeners('error');
      proc.kill();
    } catch (e) {}
  }
}

// Fallback SSH con OpenSSH nativo de Windows (localhost.run)
function startSshFallbackTunnel() {
  try {
    const sshArgs = [
      '-T',
      '-o', 'BatchMode=yes',
      '-o', 'StrictHostKeyChecking=no',
      '-o', 'UserKnownHostsFile=NUL',
      '-o', 'ServerAliveInterval=20',
      '-o', 'ServerAliveCountMax=6',
      '-o', 'ExitOnForwardFailure=yes',
      '-R', `80:127.0.0.1:${PORT}`,
      'nokey@localhost.run'
    ];
    const sshProc = spawn('ssh', sshArgs, { windowsHide: true });
    activeTunnelProc = sshProc;

    const extractUrl = data => {
      const text = data.toString();
      const match =
        text.match(/tunneled with tls termination,\s*(https:\/\/[a-zA-Z0-9.-]+\.lhr\.(?:life|rocks))/i) ||
        text.match(/(https:\/\/[a-zA-Z0-9.-]+\.lhr\.(?:life|rocks))/i);
      if (match && match[1]) {
        publicTunnelUrl = match[1];
        tunnelProvider = 'localhost.run';
        console.log(`[Túnel QR Público Activo] ${publicTunnelUrl}`);
        resolveTunnelWaiters();
      }
    };

    sshProc.stdout.on('data', extractUrl);
    sshProc.stderr.on('data', extractUrl);

    sshProc.on('close', () => {
      if (sshProc === activeTunnelProc) {
        activeTunnelProc = null;
        publicTunnelUrl = '';
        tunnelProvider = '';
        tunnelReconnectTimer = setTimeout(() => startPublicHttpsTunnel(false), 4000);
      }
    });

    sshProc.on('error', () => {
      // Si SSH no está disponible, continúa en modo LAN local
    });
  } catch (e) {
    // Continúa en modo LAN local
  }
}

// Iniciar túnel HTTPS público automático: Cloudflare Quick Tunnel (primario) con fallback a localhost.run
function startPublicHttpsTunnel(forceSshFallback = false) {
  cleanupTunnel();
  if (!forceSshFallback && CLOUDFLARED_BIN) {
    try {
      const cfArgs = [
        'tunnel',
        '--url', `http://127.0.0.1:${PORT}`,
        '--no-autoupdate',
        '--protocol', 'http2'
      ];
      const cfProc = spawn(CLOUDFLARED_BIN, cfArgs, { windowsHide: true });
      activeTunnelProc = cfProc;

      const extractCfUrl = data => {
        const text = data.toString();
        const regex = /https:\/\/([a-z0-9-]+)\.trycloudflare\.com/gi;
        let m;
        while ((m = regex.exec(text)) !== null) {
          if (m[1].toLowerCase() === 'api') continue;
          if (tunnelStartupTimer) {
            clearTimeout(tunnelStartupTimer);
            tunnelStartupTimer = null;
          }
          publicTunnelUrl = m[0];
          tunnelProvider = 'cloudflare';
          console.log(`[Túnel QR Cloudflare Activo] ${publicTunnelUrl}`);
          resolveTunnelWaiters();
          break;
        }
      };

      cfProc.stdout.on('data', extractCfUrl);
      cfProc.stderr.on('data', extractCfUrl);

      tunnelStartupTimer = setTimeout(() => {
        if (!publicTunnelUrl && cfProc === activeTunnelProc) {
          console.warn('Cloudflare Tunnel demoró en responder, cambiando a fallback SSH...');
          startPublicHttpsTunnel(true);
        }
      }, 12000);

      cfProc.on('close', () => {
        if (cfProc === activeTunnelProc) {
          if (tunnelStartupTimer) {
            clearTimeout(tunnelStartupTimer);
            tunnelStartupTimer = null;
          }
          activeTunnelProc = null;
          publicTunnelUrl = '';
          tunnelProvider = '';
          tunnelReconnectTimer = setTimeout(() => startPublicHttpsTunnel(false), 3000);
        }
      });

      cfProc.on('error', () => {
        if (cfProc === activeTunnelProc) {
          startPublicHttpsTunnel(true);
        }
      });
      return;
    } catch (e) {
      // Fallback a SSH
    }
  }
  startSshFallbackTunnel();
}

process.on('exit', cleanupTunnel);
process.on('SIGINT', () => {
  cleanupTunnel();
  process.exit(0);
});
process.on('SIGTERM', () => {
  cleanupTunnel();
  process.exit(0);
});

process.on('uncaughtException', err => {
  console.warn('Excepción controlada en servidor:', err && err.message);
});

process.on('unhandledRejection', err => {
  console.warn('Promesa controlada en servidor:', err && err.message);
});

server.on('error', err => {
  if (err && err.code === 'EADDRINUSE') {
    // El servidor ya está corriendo en segundo plano en el puerto 8080
    process.exit(0);
  }
});

server.listen(PORT, '0.0.0.0', () => {
  const lanIp = getLocalLanIp();
  console.log(`============================================================`);
  console.log(`  InvitaStudio Pro 360° — Servidor QR Activo (Turbo SSR)`);
  console.log(`  Red Local (PC y Wi-Fi): http://${lanIp}:${PORT}/?mode=guest`);
  console.log(`  Estudio Local:          http://localhost:${PORT}/`);
  console.log(`============================================================`);
  startPublicHttpsTunnel();
  setTimeout(() => syncCloudRsvpsOnce(), 2000);
  setInterval(() => syncCloudRsvpsOnce(), 7000);
});
