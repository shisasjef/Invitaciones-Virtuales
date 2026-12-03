/**
 * InvitaStudio Pro 360° — Atelier Cálido, Delicado & Amigable
 * Motor Principal de la Aplicación (100% Responsive & QR ISO-18004 Real):
 *  - Catálogo de 20 Tipografías Curadas en Vivo
 *  - Generador SVG de Sello de Cera Derretida 3D con Grabado en Relieve
 *  - Compresor de Imágenes en Cliente (Canvas WebP/JPEG) + Punto Focal Interactivo
 *  - Generador de Código QR Real Escaneable (QRious Canvas ISO-18004 + Multi-Destino)
 *  - Organizador 360° de Invitados con Menú Individual por Integrante, Mesas, DJ y Excel/PDF
 */

const FONT_CATALOG = [
  { id: 'Great Vibes', name: 'Great Vibes', family: "'Great Vibes', cursive", style: 'Caligráfica Real' },
  { id: 'Alex Brush', name: 'Alex Brush', family: "'Alex Brush', cursive", style: 'Pluma Fina' },
  { id: 'Parisienne', name: 'Parisienne', family: "'Parisienne', cursive", style: 'Cursiva Francesa' },
  { id: 'Allura', name: 'Allura', family: "'Allura', cursive", style: 'Caligrafía Fluida' },
  { id: 'Pinyon Script', name: 'Pinyon Script', family: "'Pinyon Script', cursive", style: 'Aristocrática' },
  { id: 'Sacramento', name: 'Sacramento', family: "'Sacramento', cursive", style: 'Manuscrita Sutil' },
  { id: 'Tangerine', name: 'Tangerine', family: "'Tangerine', cursive", style: 'Gala Clásica' },
  { id: 'Dancing Script', name: 'Dancing Script', family: "'Dancing Script', cursive", style: 'Cursiva Fresca' },
  { id: 'Cormorant Garamond', name: 'Cormorant Garamond', family: "'Cormorant Garamond', serif", style: 'Editorial Alta Costura' },
  { id: 'Playfair Display', name: 'Playfair Display', family: "'Playfair Display', serif", style: 'Vogue Serif' },
  { id: 'Cinzel', name: 'Cinzel', family: "'Cinzel', serif", style: 'Imperial Romana' },
  { id: 'Cinzel Decorative', name: 'Cinzel Decorative', family: "'Cinzel Decorative', serif", style: 'Realeza & Fantasía' },
  { id: 'Bodoni Moda', name: 'Bodoni Moda', family: "'Bodoni Moda', serif", style: 'Didone Pasarela' },
  { id: 'Prata', name: 'Prata', family: "'Prata', serif", style: 'Escultural' },
  { id: 'Libre Baskerville', name: 'Libre Baskerville', family: "'Libre Baskerville', serif", style: 'Literaria Tradicional' },
  { id: 'Marcellus', name: 'Marcellus', family: "'Marcellus', serif", style: 'Grabado Clásico' },
  { id: 'Tenor Sans', name: 'Tenor Sans', family: "'Tenor Sans', sans-serif", style: 'Nórdica Minimal' },
  { id: 'Josefin Sans', name: 'Josefin Sans', family: "'Josefin Sans', sans-serif", style: 'Art Déco Chic' },
  { id: 'Montserrat', name: 'Montserrat', family: "'Montserrat', sans-serif", style: 'Geométrica Moderna' },
  { id: 'Fredoka', name: 'Fredoka', family: "'Fredoka', sans-serif", style: 'Festiva & Infantil' }
];

const DIETARY_OPTIONS = [
  { value: 'Menú Estándar', label: '🍽️ Menú Estándar (Sin restricción)' },
  { value: 'Menú Infantil', label: '🍟 Menú Infantil / Niños' },
  { value: 'Celíaco (Sin TACC)', label: '🌾 Celíaco / Sin TACC' },
  { value: 'Vegetariano', label: '🧀 Vegetariano' },
  { value: 'Vegano', label: '🌱 Vegano' },
  { value: 'Sin Lactosa', label: '🥛 Sin Lactosa' },
  { value: 'Diabético / Bajo Sodio', label: '💙 Diabético / Bajo Sodio' },
  { value: 'Alergia Alimentaria', label: '⚠️ Alergia (Detallar en notas)' }
];

const PRESETS = {
  xv: {
    theme: 'romantic',
    titleFont: 'Great Vibes',
    waxShape: 'classic-drops',
    badge: 'MIS 15 AÑOS',
    sealInitials: 'V',
    title: 'Valentina',
    subtitle: 'Hay momentos inolvidables que se atesoran en el corazón para siempre. Por esa razón, quiero que compartas conmigo esta noche tan especial.',
    enableEnvelope: true,
    organizerWhatsapp: '5491123456789',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    focalX: 50,
    focalY: 32,
    overlayOpacity: 42,
    eventDate: '2026-11-21T21:00',
    dateDisplay: 'Sábado 21 de Noviembre • 21:00 hs',
    showCeremony: false,
    ceremonyName: 'Parroquia San Isidro Labrador',
    ceremonyTime: '21:00 hs',
    ceremonyAddress: 'Av. Libertador 16300, San Isidro, Buenos Aires',
    partyName: 'Salón Janos San Isidro',
    partyTime: '21:00 hs',
    partyAddress: 'Av. Márquez 1450, San Isidro, Buenos Aires',
    dressCodeTitle: 'Elegante / Formal',
    dressCodeNote: 'Colores rosa empolvado y dorado reservados exclusivamente para la quinceañera',
    giftText: 'Mi mejor regalo en esta noche mágica es tu presencia, pero si deseás hacerme un presente o colaborar con mi viaje soñado:',
    giftAlias: 'valen.mis15.mp',
    giftCbu: '0000003100084930219482',
    giftHolder: 'Valentina Gómez • MercadoPago / Banco Galicia',
    giftCashNote: 'También habrá un cofre para sobres en la recepción del salón',
    socialHashtag: '#Los15DeValen2026',
    albumUrl: 'https://photos.google.com',
    enableSalonBranding: false,
    salonName: 'Salón Janos San Isidro • Av. Márquez 1450, San Isidro, Buenos Aires',
    salonWhatsapp: '5491145678901',
    salonSlogan: 'Salones cálidos, gastronomía de autor y atención personalizada • Consultá por tu fecha',
    timeline: [
      { time: '21:00 hs', title: 'Recepción & Cocktail', desc: 'Bienvenida en los jardines y fotos sociales' },
      { time: '22:15 hs', title: 'Gran Entrada & Vals', desc: 'El momento más emotivo junto a familia y amigos' },
      { time: '23:00 hs', title: 'Cena Principal & Brindis', desc: 'Menú de 3 pasos y mesa dulce artesanal' },
      { time: '00:30 hs', title: 'Fiesta & Carnaval Carioca', desc: '¡A celebrar y bailar toda la noche!' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80'
    ],
    sectionsOrder: [
      { id: 'countdown', label: '⏳ Cuenta Regresiva & Agenda', enabled: true },
      { id: 'locations', label: '📍 Ubicación GPS (Google Maps)', enabled: true },
      { id: 'timeline', label: '🥂 Momentos de la Noche', enabled: true },
      { id: 'gallery', label: '📸 Álbum de Fotos Interactivo', enabled: true },
      { id: 'dresscode', label: '👗 Dress Code & Colores', enabled: true },
      { id: 'gifts', label: '🎁 Mesa de Regalos / CBU & Alias', enabled: true },
      { id: 'rsvp', label: '✅ Confirmación RSVP + Menús + DJ', enabled: true }
    ]
  },

  wedding: {
    theme: 'editorial',
    titleFont: 'Pinyon Script',
    waxShape: 'royal-wave',
    badge: '¡NOS CASAMOS!',
    sealInitials: 'S&M',
    title: 'Sofía & Mateo',
    subtitle: 'Después de tantos viajes, risas y sueños compartidos, decidimos dar el sí para toda la vida. Queremos festejarlo con vos.',
    enableEnvelope: true,
    organizerWhatsapp: '5491155443322',
    coverImage: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
    focalX: 50,
    focalY: 40,
    overlayOpacity: 40,
    eventDate: '2026-12-12T18:30',
    dateDisplay: 'Sábado 12 de Diciembre • 18:30 hs',
    showCeremony: true,
    ceremonyName: 'Capilla Santa Elena',
    ceremonyTime: '18:30 hs',
    ceremonyAddress: 'Av. del Libertador 4200, Palermo, CABA',
    partyName: 'Estancia Villa María',
    partyTime: '18:30 hs',
    partyAddress: 'Ruta 205 Km 47.5, Máximo Paz, Buenos Aires',
    dressCodeTitle: 'Elegante (Formal de Jardín)',
    dressCodeNote: 'Los tonos blanco, marfil y crema quedan reservados para la novia',
    giftText: 'Nuestro mejor regalo es que nos acompañes, pero si querés ayudarnos con nuestra Luna de Miel por Italia:',
    giftAlias: 'boda.sofi.mateo',
    giftCbu: '0720045888000039481029',
    giftHolder: 'Mateo Alarcón • Banco Santander',
    giftCashNote: 'Buzón disponible en la recepción para sobres',
    socialHashtag: '#BodaSofiYMateo',
    albumUrl: 'https://photos.google.com',
    enableSalonBranding: false,
    salonName: 'Estancia Villa María • Ruta 205 Km 47.5, Máximo Paz, Buenos Aires',
    salonWhatsapp: '5491155443322',
    salonSlogan: 'Bodas soñadas y celebraciones al aire libre en un entorno histórico',
    timeline: [
      { time: '18:30 hs', title: 'Ceremonia Emotiva', desc: 'Te esperamos 15 minutos antes' },
      { time: '20:00 hs', title: 'Recepción al Atardecer', desc: 'Cóctel de bienvenida en las galerías' },
      { time: '21:45 hs', title: 'Cena & Brindis', desc: 'Banquete familiar bajo las luces del parque' },
      { time: '00:00 hs', title: 'Fiesta & Música en Vivo', desc: '¡A brindar y bailar hasta el amanecer!' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80'
    ],
    sectionsOrder: [
      { id: 'countdown', label: '⏳ Cuenta Regresiva & Agenda', enabled: true },
      { id: 'locations', label: '📍 Ceremonia y Fiesta (Google Maps)', enabled: true },
      { id: 'timeline', label: '🥂 Programa de la Boda', enabled: true },
      { id: 'gallery', label: '📸 Nuestra Historia en Fotos', enabled: true },
      { id: 'dresscode', label: '👗 Dress Code', enabled: true },
      { id: 'gifts', label: '🎁 Luna de Miel (CBU & Alias)', enabled: true },
      { id: 'rsvp', label: '✅ Confirmación RSVP 360°', enabled: true }
    ]
  },

  salon: {
    theme: 'royal',
    titleFont: 'Great Vibes',
    waxShape: 'vintage-drip',
    badge: 'EVENTO EXCLUSIVO • SALÓN IMPERIAL',
    sealInitials: 'SI',
    title: 'Mis 15 • Martina',
    subtitle: 'Salón Imperial Eventos y la Familia López tienen el agrado de invitarte a compartir una velada inolvidable llena de calidez, alegría y emoción.',
    enableEnvelope: true,
    organizerWhatsapp: '5491167891234',
    coverImage: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=80',
    focalX: 50,
    focalY: 45,
    overlayOpacity: 44,
    eventDate: '2026-11-28T21:30',
    dateDisplay: 'Sábado 28 de Noviembre • 21:30 hs',
    showCeremony: false,
    ceremonyName: '',
    ceremonyTime: '21:30 hs',
    ceremonyAddress: '',
    partyName: 'Salón Imperial Eventos (Sede Central)',
    partyTime: '21:30 hs',
    partyAddress: 'Av. Hipólito Yrigoyen 8420, Lomas de Zamora, GBA',
    dressCodeTitle: 'Elegante Sport',
    dressCodeNote: 'Ingreso ágil presentando tu Pase QR en la recepción',
    giftText: 'Tu compañía es lo más valioso. Si deseás realizar un regalo digital:',
    giftAlias: 'martina.15.imperial',
    giftCbu: '0000003100099112233445',
    giftHolder: 'Martina López • MercadoPago',
    giftCashNote: 'Cofre de sobres disponible dentro del salón',
    socialHashtag: '#MartinaEnImperial',
    albumUrl: 'https://photos.google.com',
    enableSalonBranding: true,
    salonName: 'Salón Imperial Eventos (Sede Central) • Av. Hipólito Yrigoyen 8420, Lomas de Zamora, GBA',
    salonWhatsapp: '5491167891234',
    salonSlogan: '¿Querés celebrar tu evento con nosotros? Jardines, alta gastronomía propia y organización integral.',
    timeline: [
      { time: '21:30 hs', title: 'Recepción & Islas Gourmet', desc: 'Degustación de bienvenida y tragos de autor' },
      { time: '22:30 hs', title: 'Ingreso & Ceremonia de Velas', desc: 'En el salón principal' },
      { time: '00:00 hs', title: 'Tanda de Baile & Show', desc: 'Música y sorpresas para toda la familia' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80'
    ],
    sectionsOrder: [
      { id: 'countdown', label: '⏳ Cuenta Regresiva', enabled: true },
      { id: 'locations', label: '📍 Cómo Llegar al Salón (GPS)', enabled: true },
      { id: 'timeline', label: '🥂 Cronograma en Salón', enabled: true },
      { id: 'gallery', label: '📸 Fotos del Salón y Quinceañera', enabled: true },
      { id: 'dresscode', label: '👗 Código de Vestimenta', enabled: true },
      { id: 'gifts', label: '🎁 Regalos / Alias', enabled: true },
      { id: 'rsvp', label: '✅ Confirmación & Menú Especial Salón', enabled: true }
    ]
  },

  kids: {
    theme: 'kids',
    titleFont: 'Fredoka',
    waxShape: 'classic-drops',
    badge: '¡TE INVITO A MI CUMPLE!',
    sealInitials: 'B5',
    title: '¡Bauti cumple 5!',
    subtitle: 'Preparate para una tarde hermosa llena de juegos, aventuras, merienda súper rica y mucha diversión con amigos.',
    enableEnvelope: true,
    organizerWhatsapp: '5491133445566',
    coverImage: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
    focalX: 50,
    focalY: 50,
    overlayOpacity: 36,
    eventDate: '2026-11-15T16:00',
    dateDisplay: 'Domingo 15 de Noviembre • 16:00 a 19:30 hs',
    showCeremony: false,
    ceremonyName: '',
    ceremonyTime: '16:00 hs',
    ceremonyAddress: '',
    partyName: 'Multiespacio Aventura Kids',
    partyTime: '16:00 hs',
    partyAddress: 'Av. Cabildo 3150, Belgrano, CABA',
    dressCodeTitle: 'Ropa Cómoda para Jugar',
    dressCodeNote: 'Traer medias antideslizantes para el sector de camas elásticas',
    giftText: '¡El mejor regalo es que vengas a jugar! Si querés hacerle un regalito a Bauti:',
    giftAlias: 'cumple.bauti.5',
    giftCbu: '0000003100012345678901',
    giftHolder: 'Mamá Carolina • MercadoPago',
    giftCashNote: 'Talle de ropa sugerido: 6 años • Calzado: 28',
    socialHashtag: '#BautiCumple5',
    albumUrl: 'https://photos.google.com',
    enableSalonBranding: true,
    salonName: 'Multiespacio Aventura Kids • Av. Cabildo 3150, Belgrano, CABA',
    salonWhatsapp: '5491133445566',
    salonSlogan: 'Espacio cálido y seguro con plaza blanda, juegos infantiles y merienda casera.',
    timeline: [
      { time: '16:00 hs', title: 'Bienvenida y Juegos', desc: 'Sector de plaza blanda, disfraces e inflables' },
      { time: '17:30 hs', title: 'Show de Magia & Títeres', desc: 'Para reír chicos y grandes' },
      { time: '18:30 hs', title: 'Merienda, Piñata y Velitas', desc: 'Opciones sin TACC y saludables disponibles' }
    ],
    gallery: [
      'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80'
    ],
    sectionsOrder: [
      { id: 'countdown', label: '⏳ Cuenta Regresiva', enabled: true },
      { id: 'locations', label: '📍 Dirección del Salón (Google Maps)', enabled: true },
      { id: 'timeline', label: '🎈 Horarios del Cumple', enabled: true },
      { id: 'dresscode', label: '🧦 Recomendaciones (Medias)', enabled: true },
      { id: 'gifts', label: '🎁 Datos de Regalo y Talles', enabled: true },
      { id: 'rsvp', label: '✅ Confirmar Asistencia (Chicos y Adultos)', enabled: true },
      { id: 'gallery', label: '📸 Fotos', enabled: true }
    ]
  }
};

const INITIAL_GUESTS = [
  {
    id: 'g1',
    name: 'Familia García (Tíos)',
    status: 'confirmed',
    maxPasses: 4,
    adults: 2,
    kids: 2,
    attendeesDiet: [
      { name: 'Tío Carlos', type: 'adult', diet: 'Menú Estándar' },
      { name: 'Tía Laura', type: 'adult', diet: 'Vegetariano' },
      { name: 'Sofi', type: 'kid', diet: 'Celíaco (Sin TACC)' },
      { name: 'Tomi', type: 'kid', diet: 'Menú Infantil' }
    ],
    song: 'La Morocha - Luck Ra',
    message: '¡Qué emoción Valen! Sofi es celíaca y Laura vegetariana.',
    table: 'Mesa 1 (Familia)',
    phone: '5491122334455',
    updatedAt: 'Hace 2 horas'
  },
  {
    id: 'g2',
    name: 'Camila & Facundo',
    status: 'confirmed',
    maxPasses: 2,
    adults: 2,
    kids: 0,
    attendeesDiet: [
      { name: 'Camila', type: 'adult', diet: 'Vegano' },
      { name: 'Facundo', type: 'adult', diet: 'Menú Estándar' }
    ],
    song: 'Hoy - Valentino Merlo & The La Planta',
    message: '¡Ahí estaremos sin falta para celebrar toda la noche!',
    table: 'Mesa 4 (Amigos)',
    phone: '5491155667788',
    updatedAt: 'Hace 5 horas'
  },
  {
    id: 'g3',
    name: 'Familia Rodríguez',
    status: 'pending',
    maxPasses: 5,
    adults: 0,
    kids: 0,
    attendeesDiet: [],
    song: '',
    message: 'Pase enviado por WhatsApp, pendiente de confirmación',
    table: 'Mesa 2 (Familia)',
    phone: '5491199887766',
    updatedAt: 'Pendiente'
  },
  {
    id: 'g4',
    name: 'Martín Echeverría y Agustina',
    status: 'confirmed',
    maxPasses: 2,
    adults: 2,
    kids: 0,
    attendeesDiet: [
      { name: 'Martín', type: 'adult', diet: 'Menú Estándar' },
      { name: 'Agustina', type: 'adult', diet: 'Menú Estándar' }
    ],
    song: 'Tiempo de Vals - Chayanne',
    message: '¡Gracias por la invitación! Confirmadísimos.',
    table: 'Mesa 4 (Amigos)',
    phone: '5491133221100',
    updatedAt: 'Ayer'
  },
  {
    id: 'g5',
    name: 'Abuelos Marta y Jorge',
    status: 'confirmed',
    maxPasses: 2,
    adults: 2,
    kids: 0,
    attendeesDiet: [
      { name: 'Abuela Marta', type: 'adult', diet: 'Menú Estándar' },
      { name: 'Abuelo Jorge', type: 'adult', diet: 'Diabético / Bajo Sodio' }
    ],
    song: 'Motivos - Abel Pintos',
    message: 'Un orgullo enorme verte cumplir 15 años, te amamos con el alma.',
    table: 'Mesa 1 (Familia)',
    phone: '5491144112233',
    updatedAt: 'Ayer'
  },
  {
    id: 'g6',
    name: 'Lucía Pereyra',
    status: 'declined',
    maxPasses: 1,
    adults: 0,
    kids: 0,
    attendeesDiet: [],
    song: '',
    message: 'Justo estoy de viaje esa semana, ¡que pases una noche soñada!',
    table: 'Sin asignar',
    phone: '5491177889900',
    updatedAt: 'Hace 1 día'
  }
];

class InvitaStudioApp {
  constructor() {
    // Detectar si se abrió desde GitHub Pages estático o desde un enlace/QR de invitado (?mode=guest, ?gid=, ?guest=)
    const urlParams = new URLSearchParams(window.location.search);
    this.isStaticPagesMode = Boolean(window.__STATIC_PAGES_MODE__);
    this.isGuestLinkMode = Boolean(
      this.isStaticPagesMode ||
      window.__GUEST_PATH_MODE__ ||
      urlParams.get('mode') === 'guest' ||
      urlParams.get('gid') ||
      urlParams.get('guest')
    );
    if (this.isGuestLinkMode) {
      document.body.classList.add('guest-standalone-mode', 'guest-locked-mode');
    }

    const injectedServerData = window.__INITIAL_SERVER_DATA__ || null;
    const savedState = !this.isGuestLinkMode ? JSON.parse(localStorage.getItem('invitaStudio_state_v2')) : null;
    const savedGuests = !this.isGuestLinkMode ? JSON.parse(localStorage.getItem('invitaStudio_guests_v2')) : null;
    const localUpdatedAt = !this.isGuestLinkMode ? parseInt(localStorage.getItem('invitaStudio_updatedAt_v2') || '0', 10) : 0;
    const serverUpdatedAt = (injectedServerData && injectedServerData.updatedAt) || 0;

    if (this.isGuestLinkMode && injectedServerData && injectedServerData.state) {
      this.state = { ...JSON.parse(JSON.stringify(PRESETS.xv)), ...injectedServerData.state };
    } else if (savedState && localUpdatedAt >= serverUpdatedAt) {
      this.state = { ...JSON.parse(JSON.stringify(PRESETS.xv)), ...savedState };
    } else if (injectedServerData && injectedServerData.state) {
      this.state = { ...JSON.parse(JSON.stringify(PRESETS.xv)), ...injectedServerData.state };
    } else if (savedState) {
      this.state = { ...JSON.parse(JSON.stringify(PRESETS.xv)), ...savedState };
    } else {
      this.state = JSON.parse(JSON.stringify(PRESETS.xv));
    }

    if (!this.state.titleFont) this.state.titleFont = 'Great Vibes';
    if (!this.state.waxShape) this.state.waxShape = 'classic-drops';
    this.sanitizeSectionsOrder();

    if (this.isGuestLinkMode) {
      this.guests =
        injectedServerData && Array.isArray(injectedServerData.guests)
          ? injectedServerData.guests.map(g => this.normalizeGuestRecord(g))
          : [];
    } else if (Array.isArray(savedGuests) && localUpdatedAt >= serverUpdatedAt) {
      this.guests = savedGuests.map(g => this.normalizeGuestRecord(g));
    } else if (injectedServerData && Array.isArray(injectedServerData.guests)) {
      this.guests = injectedServerData.guests.map(g => this.normalizeGuestRecord(g));
    } else if (Array.isArray(savedGuests)) {
      this.guests = savedGuests.map(g => this.normalizeGuestRecord(g));
    } else {
      this.guests = JSON.parse(JSON.stringify(INITIAL_GUESTS)).map(g => this.normalizeGuestRecord(g));
    }

    if (this.isGuestLinkMode && !this.guests.length) {
      try {
        const myRsvp = JSON.parse(localStorage.getItem(`invitaStudio_myRsvp_${window.location.pathname}`) || 'null');
        if (myRsvp && myRsvp.id) {
          this.guests = [this.normalizeGuestRecord(myRsvp)];
          this.lastActivePassGuestId = myRsvp.id;
        }
      } catch (e) {}
    }

    this.guestFilter = 'all';
    this.simulatedGuestId = '';
    this.lastActivePassGuestId = this.lastActivePassGuestId || '';
    this.countdownInterval = null;

    // Configuración de Red Local + Túnel Público HTTPS + GitHub Pages Multi-Evento
    this.lanBaseUrl = 'http://localhost:8080';
    this.publicTunnelUrl = '';
    this.apiBaseUrl = window.location.protocol.startsWith('http') ? '' : 'http://localhost:8080';
    this.serverOnline = Boolean(injectedServerData && injectedServerData.state);
    this.lastServerTimestamp = Math.max(localUpdatedAt, serverUpdatedAt);
    this.serverSyncInterval = null;
    this.qrTargetMode = 'invitation';
    this.customShareUrl = '';
    this.githubStatus = {
      username: 'shisasjef',
      repo: 'invitaciones',
      publishedEvents: [],
      hasOriginRemote: false
    };

    // Estado temporal durante la apertura del modal RSVP
    this.currentRsvpMaxPasses = 10;
    this.tempAttendeesDiet = [];

    // Caché de Blob URLs para evitar re-parseo base64 en el Estudio + guardado diferido + cola de galería
    this.blobUrlCache = new Map();
    this.saveDebounceTimer = null;
    this.pendingSave = false;
    this.galleryQueueRunning = false;
    this.galleryDelayTimer = null;

    window.addEventListener('beforeunload', () => {
      if (this.pendingSave) this.flushSaveNow();
    });
  }

  sanitizeSectionsOrder() {
    if (Array.isArray(this.state.sectionsOrder)) {
      this.state.sectionsOrder = this.state.sectionsOrder
        .filter(sec => sec.id !== 'social')
        .map(sec => {
          if (sec.id === 'locations' && sec.label) {
            return { ...sec, label: sec.label.replace(/Maps\s*&\s*Waze/gi, 'Google Maps') };
          }
          return sec;
        });
    }
  }

  normalizeGuestRecord(g) {
    if (!Array.isArray(g.attendeesDiet)) {
      g.attendeesDiet = [];
      if (g.status === 'confirmed') {
        const legacyDiet = g.dietary && g.dietary !== 'Ninguna' ? g.dietary : 'Menú Estándar';
        for (let i = 0; i < (g.adults || 0); i++) {
          g.attendeesDiet.push({
            name: `Adulto ${i + 1}`,
            type: 'adult',
            diet: i === 0 ? legacyDiet : 'Menú Estándar'
          });
        }
        for (let j = 0; j < (g.kids || 0); j++) {
          g.attendeesDiet.push({
            name: `Niño ${j + 1}`,
            type: 'kid',
            diet: 'Menú Infantil'
          });
        }
      }
    }
    return g;
  }

  async init() {
    // En Modo Invitado con datos ya inyectados en el HTML: renderizar al instante en 0ms sin consultas extra ni carga de Estudio
    if (this.isGuestLinkMode && window.__INITIAL_SERVER_DATA__ && window.__INITIAL_SERVER_DATA__.state) {
      this.sanitizeSectionsOrder();
      this.checkUrlParameters();
      this.renderInvitation();
      this.startCountdownTimer();
      if (window.lucide) {
        lucide.createIcons();
      }
      return;
    }

    await this.detectNetworkAndSyncState();
    this.sanitizeSectionsOrder();
    this.checkUrlParameters();
    if (!this.isGuestLinkMode) {
      this.renderFontSelectorGrid();
      this.syncInputsFromState();
      this.renderEditorGallery();
      this.renderEditorTimeline();
      this.renderSectionOrderList();
      this.populatePreviewGuestSelector();
      this.renderGuestsDashboard();
      this.updateShareSection();
      this.fetchGithubStatus();
      this.syncCloudRsvpsNow(true);
    }
    this.renderInvitation();
    this.startCountdownTimer();
    if (!this.isGuestLinkMode) {
      this.startServerSyncLoop();
    }
    this.handleResponsiveLayout();
    window.addEventListener('resize', () => this.handleResponsiveLayout());

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  async fetchWithTimeout(url, options = {}, timeoutMs = 6000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  isEphemeralTunnelUrl(url) {
    return /\.(?:lhr\.(?:life|rocks)|trycloudflare\.com)\b/i.test(String(url || ''));
  }

  getDisplayImageUrl(src) {
    if (this.isGuestLinkMode || typeof src !== 'string' || !src.startsWith('data:image/')) {
      return src || '';
    }
    if (this.blobUrlCache.has(src)) {
      return this.blobUrlCache.get(src);
    }
    try {
      const commaIdx = src.indexOf(',');
      if (commaIdx === -1) return src;
      const meta = src.slice(0, commaIdx);
      const b64 = src.slice(commaIdx + 1);
      const mimeMatch = meta.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64$/);
      if (!mimeMatch) return src;
      const binStr = atob(b64);
      const len = binStr.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binStr.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: mimeMatch[1] });
      const blobUrl = URL.createObjectURL(blob);
      if (this.blobUrlCache.size >= 80) {
        const oldestKey = this.blobUrlCache.keys().next().value;
        const oldestVal = this.blobUrlCache.get(oldestKey);
        this.blobUrlCache.delete(oldestKey);
        try {
          URL.revokeObjectURL(oldestVal);
        } catch (e) {}
      }
      this.blobUrlCache.set(src, blobUrl);
      return blobUrl;
    } catch (e) {
      return src;
    }
  }

  async detectNetworkAndSyncState() {
    // En HTTP/HTTPS usar SIEMPRE el mismo origen ('') para evitar que Chrome pida permiso de Red Local
    const isHttp = window.location.protocol.startsWith('http');
    const base = isHttp ? '' : 'http://localhost:8080';

    try {
      const res = await this.fetchWithTimeout(`${base}/api/info`, {}, 5000);
      if (res && res.ok) {
        const info = await res.json();
        this.serverOnline = true;
        this.apiBaseUrl = base;
        if (info.lanUrl) this.lanBaseUrl = info.lanUrl;
        if (info.publicUrl) this.publicTunnelUrl = info.publicUrl;
        if (
          this.publicTunnelUrl &&
          this.isEphemeralTunnelUrl(this.customShareUrl) &&
          !this.customShareUrl.trim().startsWith(this.publicTunnelUrl)
        ) {
          this.customShareUrl = '';
        }

        let stateEndpoint = `${base}/api/state`;
        if (this.isGuestLinkMode) {
          const qs = new URLSearchParams(window.location.search);
          qs.set('mode', 'guest');
          stateEndpoint = `${base}/api/state?${qs.toString()}`;
        }
        const stateRes = await this.fetchWithTimeout(stateEndpoint, {}, 6000);
        if (stateRes && stateRes.ok) {
          const remoteData = await stateRes.json();
          const localUpdatedAt = parseInt(localStorage.getItem('invitaStudio_updatedAt_v2') || '0', 10);
          const remoteUpdatedAt = (remoteData && remoteData.updatedAt) || 0;

          if (this.isGuestLinkMode && remoteData && remoteData.state) {
            // En modo invitado, usar SIEMPRE el estado actual del servidor
            this.state = { ...this.state, ...remoteData.state };
            this.sanitizeSectionsOrder();
            if (Array.isArray(remoteData.guests) && (remoteData.guests.length || !this.lastActivePassGuestId)) {
              this.guests = remoteData.guests.map(g => this.normalizeGuestRecord(g));
            }
            this.lastServerTimestamp = remoteUpdatedAt;
          } else if (!this.isGuestLinkMode) {
            if (remoteData && remoteData.state && remoteUpdatedAt > localUpdatedAt) {
              // El servidor tiene un evento más reciente: adoptarlo
              this.state = { ...this.state, ...remoteData.state };
              this.sanitizeSectionsOrder();
              if (Array.isArray(remoteData.guests)) {
                this.guests = remoteData.guests.map(g => this.normalizeGuestRecord(g));
              }
              this.lastServerTimestamp = remoteUpdatedAt;
              try {
                localStorage.setItem('invitaStudio_state_v2', JSON.stringify(this.state));
                localStorage.setItem('invitaStudio_guests_v2', JSON.stringify(this.guests));
                localStorage.setItem('invitaStudio_updatedAt_v2', String(remoteUpdatedAt));
              } catch (e) {}
            } else {
              // El Estudio tiene cambios propios o nuevos: publicarlos al servidor QR
              await this.syncToServer();
            }
          }
        }
        return;
      }
    } catch (e) {
      // Servidor local apagado
    }
    this.serverOnline = false;
  }

  async submitGuestRsvpToServer(guestRecord) {
    if (this.isStaticPagesMode || !guestRecord) return;
    const isHttp = window.location.protocol.startsWith('http');
    const targetBase = isHttp ? '' : 'http://localhost:8080';
    try {
      const res = await this.fetchWithTimeout(
        `${targetBase}/api/rsvp`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ guest: guestRecord })
        },
        5000
      );
      if (res && res.ok) {
        const data = await res.json();
        if (data && data.updatedAt) {
          this.lastServerTimestamp = data.updatedAt;
        }
      }
    } catch (e) {
      // Silencioso si el servidor no responde
    }
  }

  async syncToServer() {
    if (this.isStaticPagesMode || this.isGuestLinkMode) return;
    const isHttp = window.location.protocol.startsWith('http');
    const targetBase = isHttp ? '' : 'http://localhost:8080';
    const payload = { isStudio: true, state: this.state, guests: this.guests };
    try {
      const res = await this.fetchWithTimeout(
        `${targetBase}/api/state`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        },
        5000
      );
      if (res && res.ok) {
        const data = await res.json();
        this.serverOnline = true;
        this.apiBaseUrl = targetBase;
        if (data.updatedAt) {
          this.lastServerTimestamp = data.updatedAt;
          if (!this.isGuestLinkMode) {
            try {
              localStorage.setItem('invitaStudio_updatedAt_v2', String(data.updatedAt));
            } catch (e) {}
          }
        }
      }
    } catch (e) {
      // Silencioso si el servidor no responde
    }
  }

  startServerSyncLoop() {
    if (this.isGuestLinkMode) return;
    if (this.serverSyncInterval) clearInterval(this.serverSyncInterval);
    this.serverSyncInterval = setInterval(async () => {
      const isHttp = window.location.protocol.startsWith('http');
      const targetBase = isHttp ? '' : 'http://localhost:8080';
      try {
        const res = await this.fetchWithTimeout(`${targetBase}/api/info`, {}, 2500);
        if (res && res.ok) {
          const info = await res.json();
          const wasOffline = !this.serverOnline;
          const prevTunnel = this.publicTunnelUrl;
          this.serverOnline = true;
          this.apiBaseUrl = targetBase;
          if (info.lanUrl) this.lanBaseUrl = info.lanUrl;
          this.publicTunnelUrl = info.publicUrl || '';

          if (wasOffline || prevTunnel !== this.publicTunnelUrl) {
            if (this.isEphemeralTunnelUrl(this.customShareUrl)) {
              this.customShareUrl = '';
            }
            this.updateShareSection();
          }

          // Si un invitado confirmó RSVP desde su celular, traer solo las confirmaciones ligeras (/api/guests) cuando updatedAt avance
          const isStandalone = document.body.classList.contains('guest-standalone-mode');
          if (!isStandalone && info.updatedAt && info.updatedAt > this.lastServerTimestamp) {
            const stRes = await this.fetchWithTimeout(`${targetBase}/api/guests`, {}, 2500);
            if (stRes && stRes.ok) {
              const remoteData = await stRes.json();
              if (
                remoteData &&
                remoteData.updatedAt &&
                remoteData.updatedAt > this.lastServerTimestamp &&
                Array.isArray(remoteData.guests)
              ) {
                this.lastServerTimestamp = remoteData.updatedAt;
                this.guests = remoteData.guests.map(g => this.normalizeGuestRecord(g));
                localStorage.setItem('invitaStudio_guests_v2', JSON.stringify(this.guests));
                localStorage.setItem('invitaStudio_updatedAt_v2', String(remoteData.updatedAt));
                this.populatePreviewGuestSelector();
                this.renderGuestsDashboard();
              }
            }
          }
        }
      } catch (e) {
        if (this.serverOnline) {
          this.serverOnline = false;
          this.updateShareSection();
        }
      }
    }, 5000);
  }

  flushSaveNow() {
    if (this.saveDebounceTimer) {
      clearTimeout(this.saveDebounceTimer);
      this.saveDebounceTimer = null;
    }
    this.pendingSave = false;
    try {
      const now = Date.now();
      this.lastServerTimestamp = now;
      if (!this.isGuestLinkMode) {
        localStorage.setItem('invitaStudio_state_v2', JSON.stringify(this.state));
        localStorage.setItem('invitaStudio_updatedAt_v2', String(now));
      }
      localStorage.setItem('invitaStudio_guests_v2', JSON.stringify(this.guests));
    } catch (e) {
      console.warn('Almacenamiento local lleno:', e);
    }
    this.syncToServer();
  }

  saveToStorage(immediate = false) {
    if (immediate) {
      this.flushSaveNow();
      return;
    }
    this.pendingSave = true;
    if (this.saveDebounceTimer) {
      clearTimeout(this.saveDebounceTimer);
    }
    this.saveDebounceTimer = setTimeout(() => {
      this.flushSaveNow();
    }, 450);
  }

  handleResponsiveLayout() {
    if (document.body.classList.contains('guest-standalone-mode')) return;
    const isDesktop = window.innerWidth >= 1024;
    const panelGuests = document.getElementById('panelGuests');
    const panelShare = document.getElementById('panelShare');
    const inOtherTab = !panelGuests.classList.contains('hidden') || !panelShare.classList.contains('hidden');

    if (isDesktop && !inOtherTab) {
      document.getElementById('panelEditor').classList.remove('hidden');
      document.getElementById('panelPreview').classList.remove('hidden');
    } else if (!isDesktop && !inOtherTab) {
      const previewVisible = !document.getElementById('panelPreview').classList.contains('hidden');
      const editorVisible = !document.getElementById('panelEditor').classList.contains('hidden');
      if (previewVisible && editorVisible) {
        document.getElementById('panelPreview').classList.add('hidden');
      }
    }
  }

  checkUrlParameters() {
    const params = new URLSearchParams(window.location.search);
    const gid = params.get('gid');
    const guestName = params.get('guest');
    const maxPasses = parseInt(params.get('max') || '0', 10);
    const tableParam = params.get('tbl') || '';
    const mode = params.get('mode');

    if (gid && this.guests.some(g => g.id === gid)) {
      this.simulatedGuestId = gid;
    } else if (guestName) {
      const existing = this.guests.find(g => g.name.toLowerCase() === guestName.toLowerCase());
      if (existing) {
        this.simulatedGuestId = existing.id;
      } else {
        const newId = 'g_' + Date.now();
        this.guests.unshift({
          id: newId,
          name: guestName,
          status: 'pending',
          maxPasses: maxPasses || 2,
          adults: 0,
          kids: 0,
          attendeesDiet: [],
          song: '',
          message: '',
          table: tableParam || 'Por asignar',
          phone: '',
          updatedAt: 'Pase personalizado'
        });
        this.simulatedGuestId = newId;
      }
    }

    if (this.isStaticPagesMode || mode === 'guest' || guestName || gid) {
      this.isGuestLinkMode = true;
      this.toggleStandaloneGuestMode(true);
    }
  }

  // ==========================================================================
  // NAVEGACIÓN ENTRE VISTAS (PC & MÓVIL — ESTILO CÁLIDO Y RESPONSIVE)
  // ==========================================================================

  switchMainView(view) {
    const panelEditor = document.getElementById('panelEditor');
    const panelPreview = document.getElementById('panelPreview');
    const panelGuests = document.getElementById('panelGuests');
    const panelShare = document.getElementById('panelShare');

    ['studio', 'guests', 'share'].forEach(v => {
      const btn = document.getElementById(`navBtn-${v}`);
      if (!btn) return;
      if (v === view) {
        btn.className = 'main-nav-btn px-3 xl:px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 bg-[#c87a65] text-white shadow-sm whitespace-nowrap transition';
      } else {
        btn.className = 'main-nav-btn px-3 xl:px-4 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 text-[#6e5f55] hover:text-[#3b302b] whitespace-nowrap transition';
      }
    });

    if (view === 'studio') {
      panelEditor.classList.remove('hidden');
      panelPreview.classList.remove('hidden');
      panelGuests.classList.add('hidden');
      panelShare.classList.add('hidden');
      this.handleResponsiveLayout();
    } else if (view === 'guests') {
      panelEditor.classList.add('hidden');
      panelPreview.classList.add('hidden');
      panelGuests.classList.remove('hidden');
      panelShare.classList.add('hidden');
      this.renderGuestsDashboard();
    } else if (view === 'share') {
      panelEditor.classList.add('hidden');
      panelPreview.classList.add('hidden');
      panelGuests.classList.add('hidden');
      panelShare.classList.remove('hidden');
      this.updateShareSection();
      this.fetchGithubStatus();
    }
  }

  switchMobileView(tab) {
    const panelEditor = document.getElementById('panelEditor');
    const panelPreview = document.getElementById('panelPreview');
    const panelGuests = document.getElementById('panelGuests');
    const panelShare = document.getElementById('panelShare');

    ['editor', 'preview', 'guests', 'share'].forEach(t => {
      const btn = document.getElementById(`mobNav-${t}`);
      if (!btn) return;
      btn.className = t === tab
        ? 'flex flex-col items-center justify-center gap-0.5 text-[#c87a65] font-semibold relative'
        : 'flex flex-col items-center justify-center gap-0.5 text-[#8c7b70] relative';
    });

    panelEditor.classList.add('hidden');
    panelPreview.classList.add('hidden');
    panelGuests.classList.add('hidden');
    panelShare.classList.add('hidden');

    if (tab === 'editor') panelEditor.classList.remove('hidden');
    if (tab === 'preview') panelPreview.classList.remove('hidden');
    if (tab === 'guests') {
      panelGuests.classList.remove('hidden');
      this.renderGuestsDashboard();
    }
    if (tab === 'share') {
      panelShare.classList.remove('hidden');
      this.updateShareSection();
      this.fetchGithubStatus();
    }
  }

  switchEditorTab(tabId) {
    ['design', 'media', 'details', 'sections'].forEach(id => {
      const content = document.getElementById(`edTab-${id}`);
      const btn = document.getElementById(`edTabBtn-${id}`);
      if (id === tabId) {
        content.classList.remove('hidden');
        btn.className = 'ed-tab-btn py-1.5 px-1.5 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1 bg-[#f9ece8] text-[#b56752] border border-[#e8cfc7] shadow-sm';
      } else {
        content.classList.add('hidden');
        btn.className = 'ed-tab-btn py-1.5 px-1.5 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1 text-[#7d6e65] hover:text-[#3b302b] border border-transparent';
      }
    });
  }

  toggleStandaloneGuestMode(enable) {
    // Si el usuario ingresó por un link/QR de invitado (?mode=guest, ?gid=, ?guest=), NUNCA permitir volver al estudio ni mostrar el botón
    if (!enable && this.isGuestLinkMode) {
      return;
    }
    const banner = document.getElementById('exitStandaloneBanner');
    const frame = document.getElementById('phoneFrameContainer');
    if (enable) {
      document.body.classList.add('guest-standalone-mode');
      if (this.isGuestLinkMode) {
        document.body.classList.add('guest-locked-mode');
        if (banner) banner.classList.add('hidden');
      } else {
        if (banner) banner.classList.remove('hidden');
      }
      const preview = document.getElementById('panelPreview');
      if (preview) preview.classList.remove('hidden');
      if (frame) frame.classList.add('desktop-frame');
      if (!window.__openedEarly) {
        this.reopenEnvelope();
      }
    } else {
      document.body.classList.remove('guest-standalone-mode');
      if (banner) banner.classList.add('hidden');
      frame.classList.remove('desktop-frame');
      this.switchMainView('studio');
    }
  }

  setPreviewDevice(device) {
    const frame = document.getElementById('phoneFrameContainer');
    const btnMob = document.getElementById('devBtn-mobile');
    const btnDesk = document.getElementById('devBtn-desktop');

    if (device === 'desktop') {
      frame.classList.add('desktop-frame');
      btnDesk.className = 'px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 bg-[#c87a65] text-white shadow-sm transition';
      btnMob.className = 'px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 text-[#7d6e65] hover:text-[#3b302b] transition';
    } else {
      frame.classList.remove('desktop-frame');
      btnMob.className = 'px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 bg-[#c87a65] text-white shadow-sm transition';
      btnDesk.className = 'px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 text-[#7d6e65] hover:text-[#3b302b] transition';
    }
  }

  // ==========================================================================
  // SELECTOR DE LAS 20 TIPOGRAFÍAS EN VIVO
  // ==========================================================================

  renderFontSelectorGrid() {
    const grid = document.getElementById('fontGridSelector');
    if (!grid) return;
    grid.innerHTML = FONT_CATALOG.map(f => {
      const isSelected = this.state.titleFont === f.id;
      return `
        <button
          type="button"
          onclick="app.setTitleFont('${f.id}')"
          class="p-2.5 rounded-2xl border text-left transition flex flex-col justify-between min-w-0 ${
            isSelected
              ? 'border-[#c87a65] bg-[#f9ece8] ring-2 ring-[#c87a65]/25 shadow-sm'
              : 'border-[#e5d9ca] bg-[#fcf9f5] hover:border-[#d1b8a3] hover:bg-white'
          }"
        >
          <div class="text-base text-[#3b302b] truncate leading-snug" style="font-family: ${f.family};">
            ${this.state.title || f.name}
          </div>
          <div class="flex items-center justify-between gap-1 mt-1.5 pt-1 border-t border-[#efe6dc]">
            <span class="text-[10px] font-semibold text-[#5c4d44] truncate">${f.name}</span>
            <span class="text-[9px] text-[#8c7b70] truncate">${f.style}</span>
          </div>
        </button>
      `;
    }).join('');

    const badge = document.getElementById('activeFontBadge');
    if (badge) badge.textContent = this.state.titleFont;
  }

  setTitleFont(fontId) {
    this.state.titleFont = fontId;
    this.renderFontSelectorGrid();
    this.renderInvitation();
    this.saveToStorage();
  }

  // ==========================================================================
  // GENERADOR DE SELLO DE CERA DERRETIDA 3D (SVG CON RELIEVE Y PROFUNDIDAD)
  // ==========================================================================

  buildWaxSealSvg(initials, badgeText, shape = 'classic-drops') {
    const cleanInitials = (initials || 'V').trim().slice(0, 6);
    const fontObj = FONT_CATALOG.find(f => f.id === this.state.titleFont) || FONT_CATALOG[0];

    const len = cleanInitials.length;
    const fontSize = len <= 1 ? 42 : len === 2 ? 34 : len === 3 ? 28 : len === 4 ? 24 : 19;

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
    const ringLabel = (badgeText || 'INVITACIÓN ESPECIAL').toUpperCase().slice(0, 26);

    return `
      <svg viewBox="0 0 200 202" class="w-full h-full overflow-visible" xmlns="http://www.w3.org/2000/svg">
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

        <text
          x="100.8"
          y="109.4"
          text-anchor="middle"
          font-size="${fontSize}"
          font-weight="700"
          style="font-family: ${fontObj.family};"
          fill="#ffffff"
          opacity="0.28"
        >${cleanInitials}</text>

        <text
          x="99.2"
          y="106.8"
          text-anchor="middle"
          font-size="${fontSize}"
          font-weight="700"
          style="font-family: ${fontObj.family};"
          fill="#000000"
          opacity="0.5"
        >${cleanInitials}</text>

        <text
          x="100"
          y="108"
          text-anchor="middle"
          font-size="${fontSize}"
          font-weight="700"
          style="font-family: ${fontObj.family};"
          fill="var(--wax-engraved)"
        >${cleanInitials}</text>

        <line x1="72" y1="120" x2="128" y2="120" stroke="var(--wax-engraved)" stroke-width="1" opacity="0.6" />
        <text x="100" y="131" text-anchor="middle" font-size="8.5" fill="var(--wax-engraved)" opacity="0.85" letter-spacing="3">★ ★ ★</text>
      </svg>
    `;
  }

  // ==========================================================================
  // EDICIÓN DE CAMPOS, PLANTILLAS, EVENTO EN BLANCO Y TEMAS
  // ==========================================================================

  loadPreset(presetKey) {
    if (!PRESETS[presetKey]) return;
    this.state = JSON.parse(JSON.stringify(PRESETS[presetKey]));
    this.state.eventSlug = this.slugifyEventTitle(this.state.title);
    this.state.githubPagesUrl = '';
    this.state.slugManuallyEdited = false;
    this.customShareUrl = '';
    const sel = document.getElementById('presetSelector');
    if (sel) sel.value = presetKey;

    this.syncInputsFromState();
    this.renderFontSelectorGrid();
    this.renderEditorGallery();
    this.renderEditorTimeline();
    this.renderSectionOrderList();
    this.reopenEnvelope();
    this.renderInvitation();
    this.updateShareSection();
    this.saveToStorage(true);
    this.showToast(`✨ Plantilla "${this.state.title}" cargada`);
  }

  resetToBlankEvent() {
    const nextMonthDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const nextMonthIso = `${nextMonthDate}T21:00`;
    const defaultPartyName = 'Nombre del Salón o Quinta';
    const defaultPartyAddr = 'Dirección del evento, Ciudad';
    this.state = {
      theme: 'editorial',
      titleFont: 'Cormorant Garamond',
      waxShape: 'classic-drops',
      badge: 'CELEBRACIÓN ESPECIAL',
      sealInitials: 'M',
      title: 'Mi Evento Especial',
      subtitle: 'Nos encantaría compartir este día tan importante rodeados de las personas que más queremos.',
      enableEnvelope: true,
      organizerWhatsapp: '',
      coverImage: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80',
      focalX: 50,
      focalY: 40,
      overlayOpacity: 40,
      eventDate: nextMonthIso,
      dateDisplay: this.formatSpanishDateDisplay(nextMonthIso, '21:00 hs'),
      showCeremony: false,
      ceremonyName: '',
      ceremonyTime: '21:00 hs',
      ceremonyAddress: '',
      partyName: defaultPartyName,
      partyTime: '21:00 hs',
      partyAddress: defaultPartyAddr,
      dressCodeTitle: 'Elegante Sport',
      dressCodeNote: '¡Venir con muchas ganas de celebrar!',
      giftText: 'Tu presencia es nuestro mejor regalo. Si deseás hacernos un presente:',
      giftAlias: 'mi.alias.evento',
      giftCbu: '0000000000000000000000',
      giftHolder: 'Nombre del Titular • Banco / MP',
      giftCashNote: 'Habrá un buzón en la recepción del salón',
      socialHashtag: '#NuestroGranDia',
      albumUrl: 'https://photos.google.com',
      enableSalonBranding: false,
      salonName: this.buildSalonAutoName(defaultPartyName, defaultPartyAddr),
      salonWhatsapp: '',
      salonSlogan: '',
      timeline: [
        { time: '21:00 hs', title: 'Recepción & Bienvenida', desc: 'Cóctel de apertura' },
        { time: '21:00 hs', title: 'Cena & Brindis', desc: 'Momento de compartir juntos' },
        { time: '21:00 hs', title: 'Fiesta & Baile', desc: '¡A festejar toda la noche!' }
      ],
      gallery: [
        'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80'
      ],
      sectionsOrder: JSON.parse(JSON.stringify(PRESETS.xv.sectionsOrder)),
      eventSlug: 'mi-evento-especial',
      githubPagesUrl: '',
      slugManuallyEdited: false
    };
    this.customShareUrl = '';

    this.syncInputsFromState();
    this.renderFontSelectorGrid();
    this.renderEditorGallery();
    this.renderEditorTimeline();
    this.renderSectionOrderList();
    this.reopenEnvelope();
    this.renderInvitation();
    this.updateShareSection();
    this.saveToStorage(true);
    this.showToast('🌸 Lienzo listo para personalizar tu nuevo evento');
  }

  getTimeSlotOptions() {
    const slots = [];
    for (let h = 8; h < 32; h++) {
      const hour = String(h % 24).padStart(2, '0');
      slots.push(`${hour}:00 hs`);
      slots.push(`${hour}:30 hs`);
    }
    return slots;
  }

  parseEventDateTime(isoStr) {
    const fallback = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    const raw = String(isoStr || '').trim();
    const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
    const year = match ? parseInt(match[1], 10) : fallback.getFullYear();
    const month = match ? parseInt(match[2], 10) : fallback.getMonth() + 1;
    const day = match ? parseInt(match[3], 10) : fallback.getDate();
    const hours = match && match[4] ? match[4] : '21';
    const minutes = match && match[5] ? match[5] : '00';
    const padMonth = String(month).padStart(2, '0');
    const padDay = String(day).padStart(2, '0');
    return {
      year,
      month,
      day,
      hours,
      minutes,
      timeLabel: `${hours}:${minutes} hs`,
      isoDateTime: `${year}-${padMonth}-${padDay}T${hours}:${minutes}`
    };
  }

  formatSpanishDateDisplay(isoStr, customTimeLabel = null) {
    const { year, month, day, timeLabel } = this.parseEventDateTime(isoStr);
    const dateObj = new Date(year, month - 1, day, 12, 0, 0);
    const weekdays = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const months = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    const weekday = weekdays[dateObj.getDay()] || 'Sábado';
    const monthName = months[month - 1] || 'Noviembre';
    const finalTime = (customTimeLabel || timeLabel).trim();
    return `${weekday} ${day} de ${monthName} • ${finalTime}`;
  }

  buildSalonAutoName(partyName, partyAddress) {
    const name = String(partyName || '').trim();
    const addr = String(partyAddress || '').trim();
    if (name && addr) {
      return name.toLowerCase().includes(addr.toLowerCase()) ? name : `${name} • ${addr}`;
    }
    return name || addr || '';
  }

  populateDateAndTimeControls() {
    const parsed = this.parseEventDateTime(this.state.eventDate);
    const shortDays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
    const months = [
      'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
      'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    const selDay = document.getElementById('sel-eventDay');
    const selMonth = document.getElementById('sel-eventMonth');
    const selYear = document.getElementById('sel-eventYear');
    const inpEventTime = document.getElementById('inp-eventTime');

    const daysInMonth = new Date(parsed.year, parsed.month, 0).getDate();
    const safeDay = Math.min(parsed.day, daysInMonth);

    if (selDay) {
      let dayHtml = '';
      for (let d = 1; d <= daysInMonth; d++) {
        const wd = shortDays[new Date(parsed.year, parsed.month - 1, d, 12, 0, 0).getDay()];
        const padD = String(d).padStart(2, '0');
        dayHtml += `<option value="${d}" ${d === safeDay ? 'selected' : ''}>${padD} (${wd})</option>`;
      }
      selDay.innerHTML = dayHtml;
    }

    if (selMonth) {
      selMonth.innerHTML = months
        .map((m, idx) => `<option value="${idx + 1}" ${idx + 1 === parsed.month ? 'selected' : ''}>${m}</option>`)
        .join('');
    }

    if (selYear) {
      const baseYear = Math.min(2025, parsed.year);
      const maxYear = Math.max(2032, parsed.year + 2);
      let yearHtml = '';
      for (let y = baseYear; y <= maxYear; y++) {
        yearHtml += `<option value="${y}" ${y === parsed.year ? 'selected' : ''}>${y}</option>`;
      }
      selYear.innerHTML = yearHtml;
    }

    if (inpEventTime) {
      inpEventTime.value = parsed.timeLabel;
    }

    const slots = this.getTimeSlotOptions();
    const datalist = document.getElementById('studioTimeOptions');
    if (datalist) {
      datalist.innerHTML = slots.map(t => `<option value="${t}"></option>`).join('');
    }

    const timeSelectOptionsHtml =
      `<option value="">⏱️ Elegir horario rápido...</option>` +
      `<option value="${parsed.timeLabel}">⭐ ${parsed.timeLabel} (Hora del Evento)</option>` +
      slots.map(t => `<option value="${t}">${t}</option>`).join('');

    document.querySelectorAll('.time-quick-select').forEach(sel => {
      sel.innerHTML = timeSelectOptionsHtml;
    });

    const selDateQuick = document.getElementById('sel-dateDisplayQuick');
    if (selDateQuick) {
      const f1 = this.formatSpanishDateDisplay(this.state.eventDate);
      const f2 = `${f1.split(' • ')[0]} de ${parsed.year} • ${parsed.timeLabel}`;
      const f3 = `${String(parsed.day).padStart(2, '0')}.${String(parsed.month).padStart(2, '0')}.${parsed.year} • ${parsed.timeLabel}`;
      selDateQuick.innerHTML = `
        <option value="">📅 Elegir formato de fecha...</option>
        <option value="${f1}">${f1}</option>
        <option value="${f2}">${f2}</option>
        <option value="${f3}">${f3}</option>
      `;
    }

    this.populateSalonQuickDropdown();
  }

  populateSalonQuickDropdown() {
    const selSalon = document.getElementById('sel-salonNameQuick');
    if (!selSalon) return;
    const pName = String(this.state.partyName || '').trim();
    const pAddr = String(this.state.partyAddress || '').trim();
    const both = this.buildSalonAutoName(pName, pAddr);
    const options = [`<option value="">🏛️ Autocompletar desde Salón...</option>`];
    if (both) options.push(`<option value="${both}">⭐ Nombre y Dirección: ${both}</option>`);
    if (pName && pName !== both) options.push(`<option value="${pName}">Solo Nombre: ${pName}</option>`);
    if (pAddr && pAddr !== both) options.push(`<option value="${pAddr}">Solo Dirección: ${pAddr}</option>`);
    selSalon.innerHTML = options.join('');
  }

  applyPrimaryDateTimeCascade(newIsoDateTime, explicitTimeLabel = null) {
    const parsed = this.parseEventDateTime(newIsoDateTime);
    const finalTimeLabel = (explicitTimeLabel || parsed.timeLabel).trim();

    this.state.eventDate = parsed.isoDateTime;
    this.state.dateDisplay = this.formatSpanishDateDisplay(parsed.isoDateTime, finalTimeLabel);
    this.state.ceremonyTime = finalTimeLabel;
    this.state.partyTime = finalTimeLabel;

    if (Array.isArray(this.state.timeline)) {
      this.state.timeline.forEach(item => {
        item.time = finalTimeLabel;
      });
    }

    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val ?? '';
    };
    setVal('inp-eventDate', this.state.eventDate);
    setVal('inp-dateDisplay', this.state.dateDisplay);
    setVal('inp-ceremonyTime', this.state.ceremonyTime);
    setVal('inp-partyTime', this.state.partyTime);

    this.populateDateAndTimeControls();
    this.renderEditorTimeline();
    this.renderInvitation();
    this.updateShareSection();
    this.saveToStorage();
  }

  onDateDropdownChange() {
    const selDay = document.getElementById('sel-eventDay');
    const selMonth = document.getElementById('sel-eventMonth');
    const selYear = document.getElementById('sel-eventYear');
    const parsed = this.parseEventDateTime(this.state.eventDate);

    const year = selYear ? parseInt(selYear.value, 10) : parsed.year;
    const month = selMonth ? parseInt(selMonth.value, 10) : parsed.month;
    const maxDays = new Date(year, month, 0).getDate();
    const rawDay = selDay ? parseInt(selDay.value, 10) : parsed.day;
    const day = Math.min(rawDay, maxDays);

    const newIso = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T${parsed.hours}:${parsed.minutes}`;
    this.applyPrimaryDateTimeCascade(newIso);
  }

  onMainTimeSelect(timeVal) {
    if (!timeVal) return;
    this.onMainTimeInput(timeVal, true);
  }

  onMainTimeInput(rawVal, fromDropdown = false) {
    const text = String(rawVal || '').trim();
    const parsed = this.parseEventDateTime(this.state.eventDate);
    const match = text.match(/(\d{1,2})[:.](\d{2})/);

    let hours = parsed.hours;
    let minutes = parsed.minutes;
    let timeLabel = text || parsed.timeLabel;

    if (match) {
      const h = Math.min(23, Math.max(0, parseInt(match[1], 10)));
      const m = Math.min(59, Math.max(0, parseInt(match[2], 10)));
      hours = String(h).padStart(2, '0');
      minutes = String(m).padStart(2, '0');
      if (fromDropdown || /^\d{1,2}[:.]\d{2}(\s*hs)?$/i.test(text)) {
        timeLabel = `${hours}:${minutes} hs`;
      }
    }

    const newIso = `${parsed.year}-${String(parsed.month).padStart(2, '0')}-${String(parsed.day).padStart(2, '0')}T${hours}:${minutes}`;
    this.state.eventDate = newIso;
    this.state.dateDisplay = this.formatSpanishDateDisplay(newIso, timeLabel);
    this.state.ceremonyTime = timeLabel;
    this.state.partyTime = timeLabel;

    if (Array.isArray(this.state.timeline)) {
      this.state.timeline.forEach(item => {
        item.time = timeLabel;
      });
    }

    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val ?? '';
    };
    setVal('inp-eventDate', this.state.eventDate);
    setVal('inp-dateDisplay', this.state.dateDisplay);
    setVal('inp-ceremonyTime', this.state.ceremonyTime);
    setVal('inp-partyTime', this.state.partyTime);
    if (fromDropdown) {
      setVal('inp-eventTime', timeLabel);
    }

    this.renderEditorTimeline();
    this.renderInvitation();
    this.updateShareSection();
    this.saveToStorage();
  }

  syncInputsFromState() {
    const s = this.state;
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val ?? '';
    };
    const setChk = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.checked = !!val;
    };

    // Si hay nombre/dirección del salón cargados, asegurar que salonName esté autocompletado por defecto
    if ((s.partyName || s.partyAddress) && (!s.salonName || s.salonName === 'Salón Imperial Eventos & Catering' || s.salonName === 'Janos Eventos Exclusivos' || s.salonName === 'Estancia Villa María Eventos' || s.salonName === 'Multiespacio Aventura Kids')) {
      s.salonName = this.buildSalonAutoName(s.partyName, s.partyAddress);
    }

    // Si eventDate ya fue modificado respecto al texto por defecto de la plantilla, sincronizar dateDisplay y horarios
    if (s.eventDate) {
      const parsed = this.parseEventDateTime(s.eventDate);
      const expectedDatePart = this.formatSpanishDateDisplay(s.eventDate).split(' • ')[0];
      if (
        s.dateDisplay === 'Sábado 28 de Noviembre • 21:30 hs' ||
        s.dateDisplay === 'Sábado 21 de Noviembre • 21:00 hs' ||
        !s.dateDisplay
      ) {
        if (!String(s.dateDisplay || '').includes(expectedDatePart)) {
          s.dateDisplay = this.formatSpanishDateDisplay(s.eventDate, parsed.timeLabel);
          s.ceremonyTime = parsed.timeLabel;
          s.partyTime = parsed.timeLabel;
          if (Array.isArray(s.timeline)) {
            s.timeline.forEach(item => {
              item.time = parsed.timeLabel;
            });
          }
        }
      }
    }

    setVal('inp-badge', s.badge);
    setVal('inp-sealInitials', s.sealInitials);
    setVal('inp-title', s.title);
    setVal('inp-subtitle', s.subtitle);
    setVal('inp-waxShape', s.waxShape || 'classic-drops');
    setChk('inp-enableEnvelope', s.enableEnvelope);
    setVal('inp-organizerWhatsapp', s.organizerWhatsapp || '');

    setVal('inp-coverUrl', s.coverImage && s.coverImage.startsWith('data:') ? '' : s.coverImage);
    setVal('inp-overlayOpacity', s.overlayOpacity);
    const opLbl = document.getElementById('overlayOpacityVal');
    if (opLbl) opLbl.textContent = `${s.overlayOpacity}%`;

    setVal('inp-eventDate', s.eventDate);
    setVal('inp-dateDisplay', s.dateDisplay);
    setChk('inp-showCeremony', s.showCeremony);
    setVal('inp-ceremonyName', s.ceremonyName);
    setVal('inp-ceremonyTime', s.ceremonyTime);
    setVal('inp-ceremonyAddress', s.ceremonyAddress);

    setVal('inp-partyName', s.partyName);
    setVal('inp-partyTime', s.partyTime);
    setVal('inp-partyAddress', s.partyAddress);

    setVal('inp-dressCodeTitle', s.dressCodeTitle);
    setVal('inp-dressCodeNote', s.dressCodeNote);

    setVal('inp-giftText', s.giftText);
    setVal('inp-giftAlias', s.giftAlias);
    setVal('inp-giftCbu', s.giftCbu);
    setVal('inp-giftHolder', s.giftHolder);
    setVal('inp-giftCashNote', s.giftCashNote);

    setVal('inp-SocialHashtag', s.socialHashtag);
    setVal('inp-albumUrl', s.albumUrl);

    setChk('inp-enableSalonBranding', s.enableSalonBranding);
    setVal('inp-salonName', s.salonName);
    setVal('inp-salonWhatsapp', s.salonWhatsapp);
    setVal('inp-salonSlogan', s.salonSlogan);

    const focalImg = document.getElementById('focalPreviewImg');
    const reticle = document.getElementById('focalReticle');
    const coordsLbl = document.getElementById('focalCoordsLabel');
    if (focalImg) focalImg.src = this.getDisplayImageUrl(s.coverImage);
    if (reticle) {
      reticle.style.left = `${s.focalX}%`;
      reticle.style.top = `${s.focalY}%`;
    }
    if (coordsLbl) coordsLbl.textContent = `${s.focalX}%, ${s.focalY}%`;

    this.populateDateAndTimeControls();
    this.highlightActiveThemeButton();
  }

  updateField(key, value) {
    this.state[key] = value;

    // 1 y 2. Si se modifica Fecha y Hora del Evento al inicio, autocompletar Texto de Fecha Visible y todos los horarios
    if (key === 'eventDate' && value) {
      this.applyPrimaryDateTimeCascade(value);
      return;
    }

    // 3. Si se modifica Nombre del Salón o Dirección Exacta en "2. Salón / Quinta de Festejo",
    // prima el autocompletado en "Nombre del Salón / Estudio" (permitiendo también editar salonName manualmente después)
    if (key === 'partyName' || key === 'partyAddress') {
      const autoSalon = this.buildSalonAutoName(this.state.partyName, this.state.partyAddress);
      this.state.salonName = autoSalon;
      const salonInput = document.getElementById('inp-salonName');
      if (salonInput) salonInput.value = autoSalon;
      this.populateSalonQuickDropdown();
    }

    if (key === 'organizerWhatsapp') {
      this.state.salonWhatsapp = value;
      const salonWaInput = document.getElementById('inp-salonWhatsapp');
      if (salonWaInput) salonWaInput.value = value;
    }

    if (key === 'overlayOpacity') {
      document.getElementById('overlayOpacityVal').textContent = `${value}%`;
    }
    if (key === 'coverImage') {
      document.getElementById('focalPreviewImg').src = this.getDisplayImageUrl(value);
    }
    if (key === 'title') {
      this.renderFontSelectorGrid();
      if (!this.state.githubPagesUrl && !this.state.slugManuallyEdited) {
        this.state.eventSlug = this.slugifyEventTitle(value);
        const slugInp = document.getElementById('ghEventSlugInput');
        if (slugInp) slugInp.value = this.state.eventSlug;
        this.updateGithubPreviewUrl();
      }
    }
    if (key === 'enableEnvelope') {
      const env = document.getElementById('envelopeOverlay');
      if (value) env.classList.remove('opened');
      else env.classList.add('opened');
    }
    this.renderInvitation();
    this.updateShareSection();
    this.saveToStorage();
  }

  setTheme(themeName) {
    this.state.theme = themeName;
    this.highlightActiveThemeButton();
    this.renderInvitation();
    this.saveToStorage();
  }

  highlightActiveThemeButton() {
    document.querySelectorAll('.theme-Option-btn').forEach(btn => {
      const isActive = btn.dataset.theme === this.state.theme;
      if (btn.dataset.theme === 'carbon') {
        if (isActive) {
          btn.classList.add('border-[#e4e4e7]', 'ring-2', 'ring-[#71717a]');
          btn.classList.remove('border-[#27272d]');
        } else {
          btn.classList.remove('border-[#e4e4e7]', 'ring-2', 'ring-[#71717a]');
          btn.classList.add('border-[#27272d]');
        }
        return;
      }
      if (isActive) {
        btn.classList.add('border-[#c87a65]', 'bg-[#f9ece8]', 'ring-2', 'ring-[#c87a65]/25');
        btn.classList.remove('border-[#e5d9ca]', 'bg-[#fcf9f5]');
      } else {
        btn.classList.remove('border-[#c87a65]', 'bg-[#f9ece8]', 'ring-2', 'ring-[#c87a65]/25');
        btn.classList.add('border-[#e5d9ca]', 'bg-[#fcf9f5]');
      }
    });
  }

  // ==========================================================================
  // CARGA INTELIGENTE DE ARCHIVOS: COMPRESIÓN EN CLIENTE & PUNTO FOCAL
  // ==========================================================================

  compressImageFile(file, maxWidth = 1080, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = e => {
        const img = new Image();
        img.onload = () => {
          let width = img.width;
          let height = img.height;
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          let dataUrl = canvas.toDataURL('image/webp', quality);
          if (!dataUrl.startsWith('data:image/webp')) {
            dataUrl = canvas.toDataURL('image/jpeg', quality);
          }

          const origKB = Math.round(file.size / 1024);
          const newKB = Math.round((dataUrl.length * 3) / 4 / 1024);
          resolve({ dataUrl, origKB, newKB });
        };
        img.onerror = reject;
        img.src = e.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async handleCoverUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const { dataUrl, origKB, newKB } = await this.compressImageFile(file, 1080, 0.78);
      this.state.coverImage = dataUrl;
      document.getElementById('focalPreviewImg').src = this.getDisplayImageUrl(dataUrl);
      const savedPct = origKB > newKB ? Math.round(((origKB - newKB) / origKB) * 100) : 0;
      const badge = document.getElementById('compressionBadge');
      if (badge) {
        badge.textContent = `Optimizada: ${origKB}KB → ${newKB}KB (${savedPct > 0 ? '-' + savedPct + '%' : 'OK'})`;
      }
      this.renderInvitation();
      this.saveToStorage(true);
      this.showToast(`📸 Foto de portada lista (${newKB} KB)`);
    } catch (err) {
      this.showToast('No se pudo procesar la imagen', 'error');
    }
  }

  handleFocalClick(event) {
    const box = document.getElementById('focalPickerBox');
    const rect = box.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, Math.round(((event.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(0, Math.min(100, Math.round(((event.clientY - rect.top) / rect.height) * 100)));

    this.state.focalX = x;
    this.state.focalY = y;

    const reticle = document.getElementById('focalReticle');
    const coordsLbl = document.getElementById('focalCoordsLabel');
    if (reticle) {
      reticle.style.left = `${x}%`;
      reticle.style.top = `${y}%`;
    }
    if (coordsLbl) coordsLbl.textContent = `${x}%, ${y}%`;

    this.renderInvitation();
    this.saveToStorage();
  }

  async handleGalleryUpload(event) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    let added = 0;
    for (const file of files) {
      try {
        const { dataUrl } = await this.compressImageFile(file, 760, 0.76);
        this.state.gallery.push(dataUrl);
        added++;
      } catch (e) {
        console.warn(e);
      }
    }
    this.renderEditorGallery();
    this.renderInvitation();
    this.saveToStorage(true);
    this.showToast(`🖼️ ${added} foto(s) sumadas al álbum`);
  }

  removeGalleryPhoto(index) {
    this.state.gallery.splice(index, 1);
    this.renderEditorGallery();
    this.renderInvitation();
    this.saveToStorage(true);
  }

  renderEditorGallery() {
    const grid = document.getElementById('editorGalleryGrid');
    if (!grid) return;
    if (!this.state.gallery.length) {
      grid.innerHTML = `<div class="col-span-4 text-center py-5 text-xs text-[#8c7b70] border border-dashed border-[#dfd2c3] rounded-2xl bg-[#fcf9f5]">Todavía no hay fotos en el álbum. Subí tus favoritas arriba.</div>`;
      return;
    }
    grid.innerHTML = this.state.gallery
      .map(
        (src, idx) => `
      <div class="relative group aspect-square rounded-2xl overflow-hidden border border-[#e5d9ca] bg-[#f4ede4] shadow-sm">
        <img src="${this.getDisplayImageUrl(src)}" class="w-full h-full object-cover" />
        <button onclick="app.removeGalleryPhoto(${idx})" class="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-white/90 text-[#c95b6b] hover:bg-[#c95b6b] hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow" title="Quitar foto">
          ×
        </button>
      </div>
    `
      )
      .join('');
  }

  // ==========================================================================
  // ITINERARIO Y ORDENADOR DE BLOQUES MODULARES
  // ==========================================================================

  renderEditorTimeline() {
    const list = document.getElementById('editorTimelineList');
    if (!list) return;
    const parsed = this.parseEventDateTime(this.state.eventDate);
    const slots = this.getTimeSlotOptions();
    const timeOptionsHtml =
      `<option value="">⏱️ Elegir horario...</option>` +
      `<option value="${parsed.timeLabel}">⭐ ${parsed.timeLabel} (Hora del Evento)</option>` +
      slots.map(t => `<option value="${t}">${t}</option>`).join('');

    list.innerHTML = this.state.timeline
      .map(
        (item, idx) => `
      <div class="bg-[#fcf9f5] border border-[#e8dfd3] rounded-2xl p-2.5 flex items-center gap-2.5">
        <div class="relative flex items-center w-24 shrink-0">
          <input
            type="text"
            value="${item.time}"
            list="studioTimeOptions"
            oninput="app.updateTimelineItem(${idx}, 'time', this.value)"
            class="w-full bg-white border border-[#dfd2c3] rounded-xl pl-2 pr-6 py-1 text-xs text-[#b56752] font-bold text-center focus:outline-none focus:border-[#c87a65]"
            placeholder="21:00 hs"
          />
          <select
            aria-label="Seleccionar horario del momento"
            onchange="if(this.value){ app.updateTimelineItem(${idx}, 'time', this.value); app.renderEditorTimeline(); }"
            class="absolute right-0 inset-y-0 w-6 opacity-0 cursor-pointer"
            title="Desplegar lista de horarios"
          >${timeOptionsHtml}</select>
          <span class="pointer-events-none absolute right-1.5 text-[10px] text-[#8c7b70]">▾</span>
        </div>
        <div class="flex-1 min-w-0 space-y-1">
          <input type="text" value="${item.title}" oninput="app.updateTimelineItem(${idx}, 'title', this.value)" class="w-full bg-transparent text-xs font-bold text-[#3b302b] focus:outline-none" placeholder="Momento..." />
          <input type="text" value="${item.desc}" oninput="app.updateTimelineItem(${idx}, 'desc', this.value)" class="w-full bg-transparent text-[11px] text-[#7d6e65] focus:outline-none" placeholder="Breve descripción..." />
        </div>
        <button onclick="app.removeTimelineItem(${idx})" class="text-[#a8998e] hover:text-[#c95b6b] px-1.5 text-base font-bold" title="Quitar momento">×</button>
      </div>
    `
      )
      .join('');
  }

  updateTimelineItem(idx, key, val) {
    if (this.state.timeline[idx]) {
      this.state.timeline[idx][key] = val;
      this.renderInvitation();
      this.saveToStorage();
    }
  }

  addTimelineItem() {
    const parsed = this.parseEventDateTime(this.state.eventDate);
    this.state.timeline.push({
      time: parsed.timeLabel || '21:00 hs',
      title: 'Momento Especial',
      desc: 'Detalle para compartir con los invitados'
    });
    this.renderEditorTimeline();
    this.renderInvitation();
    this.saveToStorage();
  }

  removeTimelineItem(idx) {
    this.state.timeline.splice(idx, 1);
    this.renderEditorTimeline();
    this.renderInvitation();
    this.saveToStorage();
  }

  renderSectionOrderList() {
    const container = document.getElementById('sectionOrderList');
    if (!container) return;
    container.innerHTML = this.state.sectionsOrder
      .map(
        (sec, idx) => `
      <div class="flex items-center justify-between bg-[#fcf9f5] border border-[#e8dfd3] rounded-2xl px-3.5 py-2">
        <label class="flex items-center gap-2.5 text-xs text-[#3b302b] cursor-pointer flex-1 min-w-0">
          <input type="checkbox" ${sec.enabled ? 'checked' : ''} onchange="app.toggleSectionEnabled(${idx}, this.checked)" class="accent-[#c87a65] rounded cursor-pointer w-3.5 h-3.5 shrink-0" />
          <span class="truncate ${sec.enabled ? 'font-semibold text-[#3b302b]' : 'line-through text-[#a8998e]'}">${sec.label}</span>
        </label>
        <div class="flex items-center gap-1 shrink-0">
          <button onclick="app.moveSection(${idx}, -1)" ${idx === 0 ? 'disabled' : ''} class="px-2 py-0.5 rounded-lg bg-white hover:bg-[#f4ede4] border border-[#e5d9ca] text-[#6e5f55] disabled:opacity-30 text-xs font-bold">↑</button>
          <button onclick="app.moveSection(${idx}, 1)" ${idx === this.state.sectionsOrder.length - 1 ? 'disabled' : ''} class="px-2 py-0.5 rounded-lg bg-white hover:bg-[#f4ede4] border border-[#e5d9ca] text-[#6e5f55] disabled:opacity-30 text-xs font-bold">↓</button>
        </div>
      </div>
    `
      )
      .join('');
  }

  toggleSectionEnabled(idx, enabled) {
    this.state.sectionsOrder[idx].enabled = enabled;
    this.renderSectionOrderList();
    this.renderInvitation();
    this.saveToStorage();
  }

  moveSection(idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= this.state.sectionsOrder.length) return;
    const temp = this.state.sectionsOrder[idx];
    this.state.sectionsOrder[idx] = this.state.sectionsOrder[target];
    this.state.sectionsOrder[target] = temp;
    this.renderSectionOrderList();
    this.renderInvitation();
    this.saveToStorage();
  }

  // ==========================================================================
  // SOBRE DE APERTURA Y RENDERIZADO DE LA INVITACIÓN INTERACTIVA
  // ==========================================================================

  openEnvelope() {
    const env = document.getElementById('envelopeOverlay');
    if (env) env.classList.add('opened');
    this.scheduleGuestGalleryLoad(true);
    if (window.confetti) {
      confetti({
        particleCount: 50,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#d4a373', '#e8a598', '#f4d58d', '#a3b18a']
      });
    }
  }

  reopenEnvelope() {
    const env = document.getElementById('envelopeOverlay');
    if (env && this.state.enableEnvelope) {
      env.classList.remove('opened');
    }
  }

  simulateGuestPass(guestId) {
    this.simulatedGuestId = guestId;
    this.renderInvitation();
    if (guestId) {
      const g = this.guests.find(x => x.id === guestId);
      if (g) {
        this.showToast(`🎟️ Vista personalizada activa: ${g.name} (${g.maxPasses} lugares)`);
      }
    }
  }

  populatePreviewGuestSelector() {
    const sel = document.getElementById('previewGuestSelector');
    if (!sel) return;
    const current = this.simulatedGuestId;
    sel.innerHTML = `<option value="">🌐 Invitación General (Libre)</option>` +
      this.guests
        .map(g => `<option value="${g.id}" ${g.id === current ? 'selected' : ''}>🎟️ Pase: ${g.name} (${g.maxPasses} lug.)</option>`)
        .join('');
  }

  renderInvitation() {
    const s = this.state;
    const frame = document.getElementById('phoneFrameContainer');
    const scrollArea = document.getElementById('invitationScrollArea');
    if (!frame || !scrollArea) return;

    frame.className = frame.className.replace(/inv-theme-\w+/g, '').trim() + ` inv-theme-${s.theme}`;
    if (this.isGuestLinkMode) {
      document.body.className = document.body.className.replace(/inv-theme-\w+/g, '').trim() + ` inv-theme-${s.theme || 'romantic'}`;
    }
    const selectedFont = FONT_CATALOG.find(f => f.id === s.titleFont) || FONT_CATALOG[0];
    frame.style.setProperty('--inv-font-title', selectedFont.family);

    document.getElementById('envBadge').textContent = s.badge;
    document.getElementById('envTitle').textContent = s.title;
    const sealContainer = document.getElementById('waxSealSvgContainer');
    if (sealContainer) {
      sealContainer.innerHTML = this.buildWaxSealSvg(s.sealInitials, s.badge, s.waxShape);
    }

    const envOverlay = document.getElementById('envelopeOverlay');
    if (envOverlay && s.enableEnvelope === false) {
      envOverlay.classList.add('opened');
    }

    const activeGuest = this.guests.find(g => g.id === this.simulatedGuestId);
    const envGreeting = document.getElementById('envGuestGreeting');
    if (activeGuest) {
      envGreeting.classList.remove('hidden');
      document.getElementById('envGuestName').textContent = activeGuest.name;
      document.getElementById('envGuestMax').textContent = activeGuest.maxPasses;
    } else {
      envGreeting.classList.add('hidden');
    }

    const blocksHtml = s.sectionsOrder
      .filter(sec => sec.enabled)
      .map(sec => this.renderSectionBlock(sec.id, s, activeGuest))
      .join('');

    const guestPassBanner = activeGuest
      ? `
      <div class="mx-4 -mt-6 relative z-20 inv-card text-center border-2" style="border-color: var(--inv-primary);">
        <div class="text-[10px] font-bold uppercase tracking-widest" style="color: var(--inv-primary);">
          🎟️ Invitación Personalizada Exclusiva
        </div>
        <div class="invitation-heading text-2xl font-bold mt-0.5">${activeGuest.name}</div>
        <div class="text-xs mt-1 opacity-85">
          Hemos reservado con mucho cariño <strong>${activeGuest.maxPasses} ${activeGuest.maxPasses === 1 ? 'lugar' : 'lugares'}</strong> para ustedes
          ${activeGuest.table && activeGuest.table !== 'Por asignar' ? ` • <strong>${activeGuest.table}</strong>` : ''}
        </div>
      </div>
    `
      : '';

    const salonFooterHtml = s.enableSalonBranding
      ? `
      <div class="mx-4 mt-8 mb-6 p-5 rounded-3xl border text-center space-y-3" style="background: var(--inv-surface); border-color: var(--inv-border);">
        <div class="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest" style="background: var(--inv-primary-light); color: var(--inv-primary);">
          🏛️ Celebración Realizada en
        </div>
        <h4 class="invitation-heading text-2xl font-bold">${s.salonName}</h4>
        <p class="text-xs opacity-75 leading-relaxed max-w-md mx-auto">${s.salonSlogan}</p>
        <div class="pt-1 flex justify-center">
          <a href="https://wa.me/${this.formatWhatsappPhone(s.salonWhatsapp)}?text=${encodeURIComponent('Hola ' + s.salonName + '! Vi la invitación virtual de ' + s.title + ' y quería consultar por fechas disponibles para un evento.')}" target="_blank" class="inv-btn-outline text-xs">
            💬 Consultar al Salón por WhatsApp
          </a>
        </div>
      </div>
    `
      : '';

    const heroImgSrc = this.isGuestLinkMode ? s.coverImage : this.getDisplayImageUrl(s.coverImage);
    const heroGradient =
      s.theme === 'carbon'
        ? `linear-gradient(to bottom, rgba(9,9,11,0.18) 0%, rgba(9,9,11,${s.overlayOpacity / 100}) 62%, rgba(9,9,11,0.92) 100%)`
        : `linear-gradient(to bottom, rgba(45,32,24,0.12) 0%, rgba(45,32,24,${s.overlayOpacity / 100}) 62%, rgba(38,26,20,0.82) 100%)`;

    scrollArea.innerHTML = `
      <div class="guest-hero-section relative min-h-[440px] flex flex-col items-center justify-end text-center p-6 pb-12 overflow-hidden">
        <img
          id="guestHeroImg"
          src="${heroImgSrc}"
          alt="${s.title}"
          decoding="async"
          fetchpriority="high"
          onerror="window.__retryImg && window.__retryImg(this)"
          class="absolute inset-0 w-full h-full object-cover transition-all duration-500"
          style="object-position: ${s.focalX}% ${s.focalY}%;"
        />
        <div class="absolute inset-0" style="background: ${heroGradient};"></div>

        <div class="relative z-10 max-w-md mx-auto text-[#fffdf9] space-y-3">
          <div class="inline-block px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] bg-white/20 backdrop-blur-md border border-white/30">
            ${s.badge}
          </div>
          <h1 class="invitation-title-font text-5xl sm:text-6xl drop-shadow-md py-1 leading-tight">${s.title}</h1>
          <p class="text-xs sm:text-sm text-white/95 leading-relaxed font-normal">${s.subtitle}</p>
        </div>
      </div>

      ${guestPassBanner}

      <div class="guest-content-wrap px-4 py-6 space-y-5 max-w-xl mx-auto">
        ${blocksHtml}
      </div>

      ${salonFooterHtml}

      <footer class="text-center py-6 text-[11px] opacity-55 border-t" style="border-color: var(--inv-border);">
        Diseñado con cariño en <strong>InvitaStudio Atelier</strong>
      </footer>
    `;

    this.updateCountdownDOM();
    if (this.isGuestLinkMode) {
      this.scheduleGuestGalleryLoad();
    }
  }

  renderSectionBlock(secId, s, activeGuest) {
    switch (secId) {
      case 'countdown':
        return `
          <div class="inv-card text-center space-y-4">
            <div class="text-[11px] font-bold uppercase tracking-widest" style="color: var(--inv-primary);">Reserva este Momento</div>
            <div class="invitation-heading text-2xl font-bold">${s.dateDisplay}</div>
            <div class="flex items-center justify-center gap-2 sm:gap-3">
              <div class="countdown-box">
                <div id="cd-days" class="invitation-heading text-2xl font-bold" style="color: var(--inv-primary);">00</div>
                <div class="text-[10px] uppercase tracking-wider opacity-70">Días</div>
              </div>
              <div class="countdown-box">
                <div id="cd-hours" class="invitation-heading text-2xl font-bold" style="color: var(--inv-primary);">00</div>
                <div class="text-[10px] uppercase tracking-wider opacity-70">Horas</div>
              </div>
              <div class="countdown-box">
                <div id="cd-mins" class="invitation-heading text-2xl font-bold" style="color: var(--inv-primary);">00</div>
                <div class="text-[10px] uppercase tracking-wider opacity-70">Min</div>
              </div>
              <div class="countdown-box">
                <div id="cd-secs" class="invitation-heading text-2xl font-bold" style="color: var(--inv-primary);">00</div>
                <div class="text-[10px] uppercase tracking-wider opacity-70">Seg</div>
              </div>
            </div>
            <div class="pt-1">
              <button onclick="app.openCalendarModal()" class="inv-btn-outline text-xs">
                📅 Agendar en mi Calendario
              </button>
            </div>
          </div>
        `;

      case 'locations': {
        const ceremonyHtml = s.showCeremony
          ? `
          <div class="inv-card text-center space-y-3">
            <div class="w-11 h-11 rounded-full mx-auto flex items-center justify-center text-lg" style="background: var(--inv-primary-light); color: var(--inv-primary);">🕊️</div>
            <div>
              <div class="text-[10px] font-bold uppercase tracking-widest opacity-60">Ceremonia</div>
              <h3 class="invitation-heading text-2xl font-bold mt-0.5">${s.ceremonyName}</h3>
              <div class="text-xs font-semibold mt-1" style="color: var(--inv-primary);">${s.ceremonyTime}</div>
              <p class="text-xs opacity-75 mt-1">${s.ceremonyAddress}</p>
            </div>
            <div class="flex flex-wrap items-center justify-center gap-2 pt-1">
              <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.ceremonyName + ' ' + s.ceremonyAddress)}" target="_blank" class="inv-btn-primary text-xs">
                📍 Cómo llegar (Maps)
              </a>
            </div>
          </div>
        `
          : '';

        return `
          ${ceremonyHtml}
          <div class="inv-card text-center space-y-3">
            <div class="w-11 h-11 rounded-full mx-auto flex items-center justify-center text-lg" style="background: var(--inv-primary-light); color: var(--inv-primary);">🥂</div>
            <div>
              <div class="text-[10px] font-bold uppercase tracking-widest opacity-60">Lugar de Celebración</div>
              <h3 class="invitation-heading text-2xl font-bold mt-0.5">${s.partyName}</h3>
              <div class="text-xs font-semibold mt-1" style="color: var(--inv-primary);">${s.partyTime}</div>
              <p class="text-xs opacity-75 mt-1">${s.partyAddress}</p>
            </div>
            <div class="flex flex-wrap items-center justify-center gap-2 pt-1">
              <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.partyName + ' ' + s.partyAddress)}" target="_blank" class="inv-btn-primary text-xs">
                📍 Cómo llegar (Maps)
              </a>
            </div>
          </div>
        `;
      }

      case 'timeline':
        if (!s.timeline.length) return '';
        return `
          <div class="inv-card space-y-4">
            <div class="text-center">
              <div class="text-[10px] font-bold uppercase tracking-widest" style="color: var(--inv-primary);">Paso a Paso</div>
              <h3 class="invitation-heading text-2xl font-bold">Momentos del Evento</h3>
            </div>
            <div class="timeline-line space-y-4 pl-2">
              ${s.timeline
                .map(
                  item => `
                <div class="flex items-start gap-3.5 relative">
                  <div class="w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-xs font-bold z-10 shadow-sm" style="background: var(--inv-primary); color: var(--inv-on-primary, #fff);">
                    ✨
                  </div>
                  <div class="pt-0.5">
                    <span class="text-[11px] font-bold uppercase tracking-wider" style="color: var(--inv-primary);">${item.time}</span>
                    <h4 class="font-bold text-sm">${item.title}</h4>
                    <p class="text-xs opacity-75">${item.desc}</p>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `;

      case 'gallery':
        if (!s.gallery.length) return '';
        return `
          <div class="inv-card space-y-3.5">
            <div class="text-center">
              <div class="text-[10px] font-bold uppercase tracking-widest" style="color: var(--inv-primary);">Recuerdos</div>
              <h3 class="invitation-heading text-2xl font-bold">Álbum de Fotos</h3>
              <p class="text-[11px] opacity-70">Tocá cualquier imagen para verla en detalle</p>
            </div>
            <div class="guest-gallery-grid grid grid-cols-2 gap-2.5">
              ${s.gallery
                .map(src => {
                  const imgTag = this.isGuestLinkMode
                    ? `<img data-guest-src="${src}" data-loaded="0" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="Foto" decoding="async" class="w-full h-full object-cover guest-lazy-img hover:scale-105 transition duration-300" />`
                    : `<img src="${this.getDisplayImageUrl(src)}" loading="lazy" decoding="async" class="w-full h-full object-cover hover:scale-105 transition duration-300" />`;
                  return `
                <div onclick="app.openLightbox('${src}')" class="guest-gallery-card aspect-[4/3] rounded-2xl overflow-hidden cursor-zoom-in border shadow-sm" style="border-color: var(--inv-border);">
                  ${imgTag}
                </div>
              `;
                })
                .join('')}
            </div>
          </div>
        `;

      case 'dresscode':
        return `
          <div class="inv-card text-center space-y-2.5">
            <div class="w-11 h-11 rounded-full mx-auto flex items-center justify-center text-lg" style="background: var(--inv-primary-light); color: var(--inv-primary);">👗</div>
            <div class="text-[10px] font-bold uppercase tracking-widest opacity-60">Código de Vestimenta</div>
            <h3 class="invitation-heading text-2xl font-bold">${s.dressCodeTitle}</h3>
            <p class="text-xs opacity-85 px-3.5 py-2.5 rounded-2xl" style="background: var(--inv-primary-light);">${s.dressCodeNote}</p>
          </div>
        `;

      case 'gifts':
        return `
          <div class="inv-card text-center space-y-3.5">
            <div class="w-11 h-11 rounded-full mx-auto flex items-center justify-center text-lg" style="background: var(--inv-primary-light); color: var(--inv-primary);">🎁</div>
            <h3 class="invitation-heading text-2xl font-bold">Mesa de Regalos</h3>
            <p class="text-xs opacity-80 leading-relaxed">${s.giftText}</p>

            <div class="p-4 rounded-2xl text-left space-y-2.5 border" style="background: var(--inv-bg); border-color: var(--inv-border);">
              <div class="flex items-center justify-between gap-2">
                <div>
                  <div class="text-[10px] uppercase opacity-60 font-semibold">Alias Bancario / MP</div>
                  <div class="text-xs font-bold font-mono">${s.giftAlias}</div>
                </div>
                <button onclick="app.copyToClipboard('${s.giftAlias}', 'Alias copiado al portapapeles')" class="px-3 py-1.5 rounded-xl text-[11px] font-semibold shadow-sm" style="background: var(--inv-primary); color: var(--inv-on-primary, #fff);">
                  Copiar Alias
                </button>
              </div>
              <div class="flex items-center justify-between gap-2 pt-2 border-t" style="border-color: var(--inv-border);">
                <div class="overflow-hidden">
                  <div class="text-[10px] uppercase opacity-60 font-semibold">CBU / CVU</div>
                  <div class="text-xs font-mono truncate">${s.giftCbu}</div>
                </div>
                <button onclick="app.copyToClipboard('${s.giftCbu}', 'CBU copiado al portapapeles')" class="px-3 py-1.5 rounded-xl text-[11px] font-semibold shrink-0" style="background: var(--inv-primary-light); color: var(--inv-primary);">
                  Copiar CBU
                </button>
              </div>
              <div class="text-[11px] opacity-75 pt-1">${s.giftHolder}</div>
            </div>
            ${s.giftCashNote ? `<div class="text-[11px] opacity-75">✉️ ${s.giftCashNote}</div>` : ''}
          </div>
        `;

      case 'rsvp':
        return `
          <div class="inv-card text-center space-y-4 border-2" style="border-color: var(--inv-primary);">
            <div class="w-12 h-12 rounded-full mx-auto flex items-center justify-center text-xl shadow-sm" style="background: var(--inv-primary); color: var(--inv-on-primary, #fff);">💌</div>
            <div>
              <div class="text-[10px] font-bold uppercase tracking-widest" style="color: var(--inv-primary);">Nos Encantaría Contar con Vos</div>
              <h3 class="invitation-heading text-2xl font-bold mt-0.5">Confirmación de Asistencia</h3>
              <p class="text-xs opacity-80 mt-1 leading-relaxed">
                Confirmá tus lugares, indicá el <strong>menú individual de cada integrante</strong> y sugerí tu <strong>canción favorita para bailar</strong>.
              </p>
            </div>
            <button onclick="app.openRsvpModal('${activeGuest ? activeGuest.id : ''}')" class="inv-btn-primary w-full py-3.5 text-sm font-bold">
              ✨ Confirmar Asistencia y Menús
            </button>
          </div>
        `;

      default:
        return '';
    }
  }

  scheduleGuestGalleryLoad(immediate = false) {
    if (!this.isGuestLinkMode) return;
    if (this.galleryDelayTimer) {
      clearTimeout(this.galleryDelayTimer);
      this.galleryDelayTimer = null;
    }
    const envOverlay = document.getElementById('envelopeOverlay');
    const isOpened =
      immediate ||
      this.state.enableEnvelope === false ||
      Boolean(window.__openedEarly) ||
      Boolean(envOverlay && envOverlay.classList.contains('opened'));

    if (isOpened) {
      this.runGuestGalleryQueue();
    } else {
      this.galleryDelayTimer = setTimeout(() => {
        this.galleryDelayTimer = null;
        this.runGuestGalleryQueue();
      }, 1200);
    }
  }

  runGuestGalleryQueue() {
    if (this.galleryQueueRunning) return;
    const pending = Array.from(document.querySelectorAll('.guest-lazy-img[data-loaded="0"]'));
    if (!pending.length) return;

    this.galleryQueueRunning = true;
    const MAX_CONCURRENT = 2;
    let cursor = 0;
    let active = 0;

    const onSlotDone = () => {
      active = Math.max(0, active - 1);
      pump();
    };

    const loadWithRetry = (imgEl, origSrc, attempt = 0) => {
      if (!imgEl || !imgEl.isConnected) {
        onSlotDone();
        return;
      }
      const sep = origSrc.includes('?') ? '&' : '?';
      const targetUrl = attempt > 0 ? `${origSrc}${sep}r=${attempt}` : origSrc;
      const preloader = new Image();
      preloader.onload = () => {
        if (imgEl.isConnected) {
          imgEl.src = targetUrl;
          imgEl.setAttribute('data-loaded', '1');
        }
        onSlotDone();
      };
      preloader.onerror = () => {
        if (attempt < 3) {
          const delays = [700, 1500, 2800];
          setTimeout(() => loadWithRetry(imgEl, origSrc, attempt + 1), delays[attempt] || 1500);
        } else {
          if (imgEl.isConnected) {
            imgEl.src = origSrc;
            imgEl.setAttribute('data-loaded', '1');
          }
          onSlotDone();
        }
      };
      preloader.src = targetUrl;
    };

    const pump = () => {
      while (active < MAX_CONCURRENT && cursor < pending.length) {
        const imgEl = pending[cursor++];
        const origSrc = imgEl.getAttribute('data-guest-src');
        if (!origSrc || imgEl.getAttribute('data-loaded') === '1') {
          continue;
        }
        active++;
        loadWithRetry(imgEl, origSrc, 0);
      }
      if (active === 0 && cursor >= pending.length) {
        this.galleryQueueRunning = false;
        if (document.querySelector('.guest-lazy-img[data-loaded="0"]')) {
          this.runGuestGalleryQueue();
        }
      }
    };

    pump();
  }

  openLightbox(src) {
    const lb = document.getElementById('galleryLightbox');
    const img = document.getElementById('lightboxImg');
    if (lb && img) {
      const resolvedSrc = this.getDisplayImageUrl(src);
      img.removeAttribute('data-retry');
      img.setAttribute('data-orig-src', resolvedSrc);
      img.onerror = function () {
        if (window.__retryImg) window.__retryImg(this);
      };
      img.src = resolvedSrc;
      lb.classList.remove('hidden');
    }
  }

  // ==========================================================================
  // RELOJ DE CUENTA REGRESIVA EN VIVO
  // ==========================================================================

  startCountdownTimer() {
    if (this.countdownInterval) clearInterval(this.countdownInterval);
    this.countdownInterval = setInterval(() => this.updateCountdownDOM(), 1000);
  }

  updateCountdownDOM() {
    const target = new Date(this.state.eventDate).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / 1000 / 60) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    const setEl = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val).padStart(2, '0');
    };
    setEl('cd-days', days);
    setEl('cd-hours', hours);
    setEl('cd-mins', mins);
    setEl('cd-secs', secs);
  }

  // ==========================================================================
  // FORMULARIO RSVP UNIFICADO 360° (ESTILO DELICADO Y CÁLIDO)
  // ==========================================================================

  openRsvpModal(guestId = '') {
    const modal = document.getElementById('rsvpModal');
    const g = this.guests.find(x => x.id === (guestId || this.simulatedGuestId));

    document.getElementById('rsvpGuestId').value = g ? g.id : '';
    document.getElementById('rsvpName').value = g ? g.name : '';
    document.getElementById('rsvpPhone').value = g ? g.phone : '';
    document.getElementById('rsvpSong').value = g && g.song ? g.song : '';
    document.getElementById('rsvpMessage').value = g && g.message && g.status !== 'pending' ? g.message : '';

    const targetStatus = g && g.status === 'declined' ? 'declined' : 'confirmed';
    const radio = document.querySelector(`input[name="rsvpStatus"][value="${targetStatus}"]`);
    if (radio) radio.checked = true;
    this.toggleRsvpAttendanceFields();

    this.currentRsvpMaxPasses = g ? g.maxPasses : 10;
    this.tempAttendeesDiet = g && Array.isArray(g.attendeesDiet) && g.attendeesDiet.length
      ? JSON.parse(JSON.stringify(g.attendeesDiet))
      : [];

    const maxLbl = document.getElementById('rsvpMaxLabel');
    if (maxLbl) {
      maxLbl.textContent = g ? `(Cupo reservado: ${g.maxPasses} lug.)` : '';
    }

    const initialAdults = g && g.adults > 0 ? g.adults : (g ? Math.min(2, g.maxPasses) : 2);
    const initialKids = g && g.kids > 0 ? g.kids : 0;

    const adultsSel = document.getElementById('rsvpAdults');
    adultsSel.innerHTML = '';
    for (let i = 1; i <= this.currentRsvpMaxPasses; i++) {
      adultsSel.innerHTML += `<option value="${i}" ${i === initialAdults ? 'selected' : ''}>${i} ${i === 1 ? 'Adulto' : 'Adultos'}</option>`;
    }

    this.populateKidsSelect(initialAdults, initialKids);
    this.renderRsvpAttendeesDietRows();

    modal.classList.remove('hidden');
  }

  populateKidsSelect(adultsCount, desiredKids = 0) {
    const kidsSel = document.getElementById('rsvpKids');
    const remaining = Math.max(0, this.currentRsvpMaxPasses - adultsCount);
    const selectedKids = Math.min(desiredKids, remaining);

    kidsSel.innerHTML = '';
    for (let k = 0; k <= remaining; k++) {
      const label = k === 0 ? 'Sin niños' : `${k} ${k === 1 ? 'Niño / Menor' : 'Niños / Menores'}`;
      kidsSel.innerHTML += `<option value="${k}" ${k === selectedKids ? 'selected' : ''}>${label}</option>`;
    }
  }

  onRsvpCountChange(changedSource) {
    const adults = parseInt(document.getElementById('rsvpAdults').value || '1', 10);
    let kids = parseInt(document.getElementById('rsvpKids').value || '0', 10);

    if (changedSource === 'adults') {
      this.populateKidsSelect(adults, kids);
      kids = parseInt(document.getElementById('rsvpKids').value || '0', 10);
    }
    this.renderRsvpAttendeesDietRows();
  }

  updateTempAttendeeField(idx, field, val) {
    if (this.tempAttendeesDiet[idx]) {
      this.tempAttendeesDiet[idx][field] = val;
      if (field === 'diet') {
        this.renderRsvpAttendeesDietRows();
      }
    }
  }

  renderRsvpAttendeesDietRows() {
    const adults = parseInt(document.getElementById('rsvpAdults')?.value || '1', 10);
    const kids = parseInt(document.getElementById('rsvpKids')?.value || '0', 10);
    const total = adults + kids;

    const badge = document.getElementById('rsvpTotalBadgesCount');
    if (badge) {
      badge.textContent = `${total} ${total === 1 ? 'asistente' : 'asistentes'} (${adults} ad. + ${kids} niñ.)`;
    }

    const prevAdults = this.tempAttendeesDiet.filter(a => a.type === 'adult');
    const prevKids = this.tempAttendeesDiet.filter(a => a.type === 'kid');
    const nextList = [];

    for (let i = 0; i < adults; i++) {
      nextList.push(
        prevAdults[i] || {
          name: i === 0 ? 'Adulto 1 (Titular)' : `Adulto ${i + 1}`,
          type: 'adult',
          diet: 'Menú Estándar'
        }
      );
    }

    for (let j = 0; j < kids; j++) {
      nextList.push(
        prevKids[j] || {
          name: `Niño/a ${j + 1}`,
          type: 'kid',
          diet: 'Menú Infantil'
        }
      );
    }

    this.tempAttendeesDiet = nextList;

    const container = document.getElementById('rsvpAttendeesDietList');
    if (!container) return;

    container.innerHTML = this.tempAttendeesDiet
      .map((att, idx) => {
        const isSpecial = att.diet !== 'Menú Estándar' && att.diet !== 'Menú Infantil';
        const typeTag = att.type === 'kid' ? '👶 Menor' : '🧑 Adulto';
        const optionsHtml = DIETARY_OPTIONS.map(
          opt => `<option value="${opt.value}" ${att.diet === opt.value ? 'selected' : ''}>${opt.label}</option>`
        ).join('');

        return `
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-2.5 rounded-2xl border transition ${
            isSpecial
              ? 'bg-[#fbf3e6] border-[#e6cda5]'
              : 'bg-white border-[#e8dfd3]'
          }">
            <div class="sm:col-span-5 flex items-center gap-1.5">
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-[#f4ede4] text-[#6e5f55] shrink-0">#${idx + 1} ${typeTag}</span>
              <input
                type="text"
                value="${att.name}"
                oninput="app.updateTempAttendeeField(${idx}, 'name', this.value)"
                placeholder="Nombre del integrante"
                class="w-full bg-transparent border-b border-[#dfd2c3] focus:border-[#c87a65] px-1 py-0.5 text-xs font-medium text-[#3b302b] focus:outline-none"
              />
            </div>
            <div class="sm:col-span-7">
              <select
                onchange="app.updateTempAttendeeField(${idx}, 'diet', this.value)"
                class="w-full bg-[#fcf9f5] border ${
                  isSpecial ? 'border-[#d6b075] text-[#8c5e24] font-bold' : 'border-[#e5d9ca] text-[#4a3d36]'
                } rounded-xl px-2.5 py-1.5 text-xs focus:outline-none cursor-pointer"
              >
                ${optionsHtml}
              </select>
            </div>
          </div>
        `;
      })
      .join('');
  }

  closeRsvpModal() {
    document.getElementById('rsvpModal').classList.add('hidden');
  }

  toggleRsvpAttendanceFields() {
    const status = document.querySelector('input[name="rsvpStatus"]:checked')?.value;
    const fields = document.getElementById('rsvpAttendingFields');
    if (status === 'declined') {
      fields.classList.add('hidden');
    } else {
      fields.classList.remove('hidden');
    }
  }

  async submitCloudRsvp(guestRecord) {
    const cloudKey = this.state && this.state.cloudSyncKey;
    if (!cloudKey || !guestRecord || !guestRecord.name) return false;
    const baseUrl = `https://textdb.dev/api/data/${cloudKey}`;
    try {
      let doc = { updatedAt: 0, clearedAt: 0, rsvps: [] };
      try {
        const getRes = await this.fetchWithTimeout(`${baseUrl}?t=${Date.now()}`, { cache: 'no-store' }, 6000);
        if (getRes && getRes.ok) {
          const txt = await getRes.text();
          if (txt && txt.trim()) {
            const parsed = JSON.parse(txt);
            if (parsed && typeof parsed === 'object') doc = parsed;
          }
        }
      } catch (e) {}

      const list = Array.isArray(doc.rsvps) ? doc.rsvps : [];
      const lowerName = guestRecord.name.trim().toLowerCase();
      const idx = list.findIndex(
        x => x && ((guestRecord.id && x.id === guestRecord.id) || (x.name && x.name.toLowerCase() === lowerName))
      );
      if (idx >= 0) {
        list[idx] = { ...list[idx], ...guestRecord };
      } else {
        list.unshift(guestRecord);
      }
      const nextDoc = {
        updatedAt: Date.now(),
        clearedAt: Number(doc.clearedAt || 0),
        rsvps: list
      };
      const postRes = await this.fetchWithTimeout(
        baseUrl,
        {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify(nextDoc)
        },
        7000
      );
      return Boolean(postRes && postRes.ok);
    } catch (e) {
      return false;
    }
  }

  async submitRsvpForm(event) {
    event.preventDefault();
    const gid = document.getElementById('rsvpGuestId').value;
    const name = document.getElementById('rsvpName').value.trim();
    const status = document.querySelector('input[name="rsvpStatus"]:checked')?.value || 'confirmed';
    let adults = parseInt(document.getElementById('rsvpAdults').value || '1', 10);
    let kids = parseInt(document.getElementById('rsvpKids').value || '0', 10);
    const phone = document.getElementById('rsvpPhone').value.trim();
    const song = document.getElementById('rsvpSong').value.trim();
    const message = document.getElementById('rsvpMessage').value.trim();

    let guestRecord = this.guests.find(x => x.id === gid || x.name.toLowerCase() === name.toLowerCase());

    if (status === 'declined') {
      adults = 0;
      kids = 0;
      this.tempAttendeesDiet = [];
    }

    const attendeesDietCopy = status === 'confirmed' ? JSON.parse(JSON.stringify(this.tempAttendeesDiet)) : [];
    const nowTs = Date.now();

    if (guestRecord) {
      guestRecord.name = name;
      guestRecord.status = status;
      guestRecord.adults = adults;
      guestRecord.kids = kids;
      guestRecord.maxPasses = Math.max(guestRecord.maxPasses || 1, adults + kids);
      guestRecord.attendeesDiet = attendeesDietCopy;
      guestRecord.phone = phone || guestRecord.phone;
      guestRecord.song = song || guestRecord.song;
      guestRecord.message = message;
      guestRecord.submittedAt = nowTs;
      guestRecord.updatedAt = 'Recién';
    } else {
      guestRecord = {
        id: 'g_' + nowTs,
        name,
        status,
        maxPasses: Math.max(1, adults + kids),
        adults,
        kids,
        attendeesDiet: attendeesDietCopy,
        phone,
        song,
        message,
        table: 'Por asignar',
        submittedAt: nowTs,
        updatedAt: 'Recién'
      };
      this.guests.unshift(guestRecord);
    }

    this.lastActivePassGuestId = guestRecord.id;
    const submitBtn = document.getElementById('btnSubmitRsvpForm');
    const prevBtnText = submitBtn ? submitBtn.textContent : '';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ Guardando confirmación...';
    }

    let cloudOk = true;
    try {
      if (this.isStaticPagesMode) {
        try {
          localStorage.setItem(`invitaStudio_myRsvp_${window.location.pathname}`, JSON.stringify(guestRecord));
        } catch (e) {}
        cloudOk = await this.submitCloudRsvp(guestRecord);
      } else if (this.isGuestLinkMode) {
        try {
          localStorage.setItem(`invitaStudio_myRsvp_${window.location.pathname}`, JSON.stringify(guestRecord));
        } catch (e) {}
        await this.submitGuestRsvpToServer(guestRecord);
        if (this.state && this.state.cloudSyncKey) {
          this.submitCloudRsvp(guestRecord);
        }
      } else {
        this.saveToStorage(true);
        this.populatePreviewGuestSelector();
        this.renderGuestsDashboard();
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = prevBtnText || '✅ Confirmar mi Asistencia';
      }
    }

    this.closeRsvpModal();

    if (status === 'confirmed') {
      if (window.confetti) {
        confetti({
          particleCount: 75,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#c87a65', '#e8a598', '#f4d58d', '#4d8b6e']
        });
      }
      this.showGuestQrPass(guestRecord.id);
      this.showToast(
        cloudOk
          ? '✅ ¡Confirmación registrada en la lista!'
          : '⚠️ Guardado en tu celular (sin conexión nube momentánea)'
      );
    } else {
      this.showToast(
        cloudOk
          ? '✓ Respuesta registrada en la lista. ¡Muchas gracias por avisarnos!'
          : '✓ Respuesta guardada en tu celular. ¡Gracias por avisarnos!'
      );
    }
  }

  formatWhatsappPhone(raw) {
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

  sendRsvpConfirmationToHost() {
    const g = this.guests.find(x => x.id === this.lastActivePassGuestId) || this.guests[0];
    if (!g) return;

    const seats = g.status === 'confirmed' ? g.adults + g.kids : 0;
    const dietLines = (g.attendeesDiet || [])
      .map(a => `  • ${a.name}: ${a.diet}`)
      .join('\n');

    const msg =
      `✨ *CONFIRMACIÓN DE ASISTENCIA — ${this.state.title}*\n\n` +
      `👤 *Invitado/Familia:* ${g.name}\n` +
      `✅ *Estado:* Confirmado (${seats} ${seats === 1 ? 'lugar' : 'lugares'}: ${g.adults} ad. + ${g.kids} niñ.)\n` +
      (dietLines ? `🍽️ *Menús por integrante:*\n${dietLines}\n` : '') +
      (g.song ? `🎵 *Canción para el DJ:* ${g.song}\n` : '') +
      (g.message ? `💌 *Mensaje:* "${g.message}"` : '');

    const hostPhone = this.formatWhatsappPhone(this.state.organizerWhatsapp);
    const waUrl = hostPhone
      ? `https://wa.me/${hostPhone}?text=${encodeURIComponent(msg)}`
      : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');
  }

  formatFamilyDietarySummary(g) {
    if (g.status !== 'confirmed' || !Array.isArray(g.attendeesDiet) || !g.attendeesDiet.length) {
      return 'Sin confirmar';
    }
    const counts = {};
    g.attendeesDiet.forEach(a => {
      counts[a.diet] = (counts[a.diet] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([diet, c]) => `${c}x ${diet}`)
      .join(' | ');
  }

  hasSpecialDietInFamily(g) {
    if (g.status !== 'confirmed' || !Array.isArray(g.attendeesDiet)) return false;
    return g.attendeesDiet.some(a => a.diet !== 'Menú Estándar' && a.diet !== 'Menú Infantil');
  }

  // ==========================================================================
  // DASHBOARD DE INVITADOS, CATERING POR PERSONA, MESAS & REPORTE IMPRIMIBLE
  // ==========================================================================

  setGuestFilter(filter) {
    this.guestFilter = filter;
    document.querySelectorAll('.guest-filter-btn').forEach(btn => {
      if (btn.dataset.gfilter === filter) {
        btn.className = 'guest-filter-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#c87a65] text-white shadow-sm';
      } else {
        btn.className = 'guest-filter-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#f4ede4] text-[#6e5f55] hover:text-[#3b302b]';
      }
    });
    this.renderGuestsDashboard();
  }

  filterByTableName(tableName) {
    const searchInp = document.getElementById('guestSearchInput');
    if (searchInp) {
      searchInp.value = searchInp.value === tableName ? '' : tableName;
      this.renderGuestsDashboard();
    }
  }

  renderGuestsDashboard() {
    let totalConfirmed = 0;
    let totalAdults = 0;
    let totalKids = 0;
    let totalDeclined = 0;
    let respondedGroups = 0;
    let pendingGroups = 0;
    const dietaryPlatesMap = {};
    const tablesCountMap = {};
    let songsCount = 0;

    this.guests.forEach(g => {
      this.normalizeGuestRecord(g);
      if (g.status === 'confirmed') {
        const count = (g.adults || 0) + (g.kids || 0);
        totalConfirmed += count;
        totalAdults += g.adults || 0;
        totalKids += g.kids || 0;
        respondedGroups++;

        const tbl = (g.table || 'Por asignar').trim() || 'Por asignar';
        tablesCountMap[tbl] = (tablesCountMap[tbl] || 0) + count;

        g.attendeesDiet.forEach(att => {
          const dietKey = att.diet || 'Menú Estándar';
          dietaryPlatesMap[dietKey] = (dietaryPlatesMap[dietKey] || 0) + 1;
        });
      } else if (g.status === 'declined') {
        totalDeclined++;
        respondedGroups++;
      } else {
        pendingGroups++;
      }
      if (g.song && g.song.trim()) {
        songsCount++;
      }
    });

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setTxt('kpiConfirmedTotal', totalConfirmed);
    setTxt('kpiAdults', totalAdults);
    setTxt('kpiKids', totalKids);
    setTxt('kpiDeclined', totalDeclined);
    setTxt('kpiTotalGroups', this.guests.length);
    setTxt('kpiRespondedGroups', respondedGroups);
    setTxt('kpiPendingGroups', pendingGroups);
    setTxt('kpiSongsCount', songsCount);
    setTxt('navGuestBadge', `${totalConfirmed} conf.`);
    setTxt('mobGuestBadge', totalConfirmed);

    const dietContainer = document.getElementById('kpiDietaryBreakdown');
    if (dietContainer) {
      const entries = Object.entries(dietaryPlatesMap);
      if (!entries.length) {
        dietContainer.innerHTML = `<span class="text-xs text-[#8c7b70]">Sin platos confirmados aún</span>`;
      } else {
        dietContainer.innerHTML = entries
          .map(([diet, count]) => {
            const isSpecial = diet !== 'Menú Estándar' && diet !== 'Menú Infantil';
            return `<span class="px-2 py-0.5 rounded-xl text-[11px] font-semibold border ${
              isSpecial
                ? 'bg-[#fbf3e6] text-[#9c6d32] border-[#ebd7b7]'
                : 'bg-[#fcf9f5] text-[#5c4d44] border-[#e8dfd3]'
            }">${diet}: <strong>${count}</strong></span>`;
          })
          .join('');
      }
    }

    const tablesContainer = document.getElementById('tablesSummaryContainer');
    if (tablesContainer) {
      const tableEntries = Object.entries(tablesCountMap);
      if (!tableEntries.length) {
        tablesContainer.innerHTML = `<span class="text-xs text-[#8c7b70]">Aún no hay mesas con invitados confirmados</span>`;
      } else {
        tablesContainer.innerHTML = tableEntries
          .map(
            ([tbl, cnt]) => `
            <button onclick="app.filterByTableName('${tbl.replace(/'/g, "\\'")}')" class="px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-white hover:bg-[#f9ece8] text-[#5c4d44] hover:text-[#b56752] border border-[#e5d9ca] transition shadow-sm flex items-center gap-1" title="Clic para filtrar esta mesa">
              <span>🪑 ${tbl}:</span>
              <strong class="text-[#3b302b]">${cnt} ${cnt === 1 ? 'lugar' : 'lug.'}</strong>
            </button>
          `
          )
          .join('');
      }
    }

    const query = (document.getElementById('guestSearchInput')?.value || '').toLowerCase().trim();
    const filtered = this.guests.filter(g => {
      if (this.guestFilter === 'confirmed' && g.status !== 'confirmed') return false;
      if (this.guestFilter === 'pending' && g.status !== 'pending') return false;
      if (this.guestFilter === 'declined' && g.status !== 'declined') return false;
      if (this.guestFilter === 'dietary' && !this.hasSpecialDietInFamily(g)) return false;
      if (query) {
        const attendeesStr = (g.attendeesDiet || []).map(a => `${a.name} ${a.diet}`).join(' ');
        const hay = `${g.name} ${g.table} ${attendeesStr} ${g.song} ${g.message}`.toLowerCase();
        return hay.includes(query);
      }
      return true;
    });

    const tbody = document.getElementById('guestTableBody');
    if (!tbody) return;

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="7" class="py-10 text-center text-[#8c7b70]">No hay invitados en esta vista. Podés crear un nuevo pase arriba.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .map(g => {
        const statusBadge =
          g.status === 'confirmed'
            ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#e9f5ee] text-[#3b7559] border border-[#c5e3d2] whitespace-nowrap">✓ Confirmado</span>`
            : g.status === 'declined'
            ? `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#fceeef] text-[#b54756] border border-[#f2c7cd] whitespace-nowrap">✕ No asiste</span>`
            : `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[#fbf3e6] text-[#9c6d32] border border-[#ebd7b7] whitespace-nowrap">⏳ Pendiente</span>`;

        const confirmedSeats = g.status === 'confirmed' ? g.adults + g.kids : 0;

        let dietBreakdownHtml = `<span class="text-[#a8998e]">—</span>`;
        if (g.status === 'confirmed' && g.attendeesDiet && g.attendeesDiet.length) {
          dietBreakdownHtml = `<div class="flex flex-wrap gap-1 max-w-xs">` +
            g.attendeesDiet
              .map(att => {
                const isSpec = att.diet !== 'Menú Estándar' && att.diet !== 'Menú Infantil';
                return `<span class="px-2 py-0.5 rounded-lg text-[10px] border ${
                  isSpec
                    ? 'bg-[#fbf3e6] text-[#9c6d32] border-[#e6cda5] font-bold'
                    : 'bg-[#fcf9f5] text-[#5c4d44] border-[#e8dfd3]'
                }">${att.name}: ${att.diet}</span>`;
              })
              .join('') +
            `</div>`;
        }

        return `
        <tr class="hover:bg-[#fcf9f5] transition">
          <td class="py-3 px-2.5">
            <div class="font-bold text-[#3b302b] text-xs">${g.name}</div>
            <div class="text-[11px] text-[#8c7b70]">${g.phone ? '📱 ' + g.phone : 'Sin teléfono'} • ${g.updatedAt}</div>
          </td>
          <td class="py-3 px-2.5">${statusBadge}</td>
          <td class="py-3 px-2.5 whitespace-nowrap">
            <div class="font-bold text-[#3b302b]">${confirmedSeats} / ${g.maxPasses} lug.</div>
            <div class="text-[11px] text-[#8c7b70]">${g.adults} ad. + ${g.kids} niñ.</div>
          </td>
          <td class="py-3 px-2.5">${dietBreakdownHtml}</td>
          <td class="py-3 px-2.5 max-w-[200px]">
            ${g.song ? `<div class="text-[#b56752] font-semibold truncate">🎵 ${g.song}</div>` : '<div class="text-[#a8998e]">—</div>'}
            ${g.message ? `<div class="text-[11px] text-[#7d6e65] italic truncate" title="${g.message}">"${g.message}"</div>` : ''}
          </td>
          <td class="py-3 px-2.5">
            <input type="text" value="${g.table || ''}" onchange="app.updateGuestTable('${g.id}', this.value)" class="studio-input px-2 py-1 text-xs font-medium text-[#3b302b] w-28" />
          </td>
          <td class="py-3 px-2.5 text-right whitespace-nowrap">
            <div class="inline-flex items-center gap-1">
              <button onclick="app.openRsvpModal('${g.id}')" class="px-2 py-1 rounded-xl bg-[#f4ede4] hover:bg-[#e8dfd3] text-[#4a3d36] text-[11px] font-semibold transition" title="Editar integrantes y menús de esta familia">
                ✏️ Menús
              </button>
              <button onclick="app.copyGuestPassUrl('${g.id}')" class="px-2 py-1 rounded-xl bg-[#f9ece8] hover:bg-[#f3ddd6] text-[#b56752] border border-[#e8cfc7] text-[11px] font-semibold transition" title="Copiar link personalizado con cupo máximo">
                🔗 Link
              </button>
              <button onclick="app.sendGuestWhatsapp('${g.id}')" class="px-2 py-1 rounded-xl bg-[#e9f5ee] hover:bg-[#daf0e3] text-[#3b7559] border border-[#c5e3d2] text-[11px] font-semibold transition" title="Enviar invitación personalizada por WhatsApp">
                WA
              </button>
              <button onclick="app.showGuestQrPass('${g.id}')" class="px-2 py-1 rounded-xl bg-[#fbf3e6] hover:bg-[#f5e7cf] text-[#9c6d32] border border-[#ebd7b7] text-[11px] font-semibold transition" title="Ver Pase QR de acceso">
                QR
              </button>
              <button onclick="app.deleteGuest('${g.id}')" class="px-2 py-1 rounded-xl bg-[#fceeef] hover:bg-[#f7d6da] text-[#c95b6b] text-[11px] font-bold transition" title="Quitar de la lista">
                ×
              </button>
            </div>
          </td>
        </tr>
      `;
      })
      .join('');
  }

  updateGuestTable(guestId, tableVal) {
    const g = this.guests.find(x => x.id === guestId);
    if (g) {
      g.table = tableVal;
      this.saveToStorage();
      this.renderGuestsDashboard();
      this.showToast(`🪑 Mesa asignada para ${g.name}`);
    }
  }

  async deleteGuest(guestId) {
    const target = this.guests.find(x => x.id === guestId);
    this.guests = this.guests.filter(x => x.id !== guestId);
    const now = Date.now();
    this.lastServerTimestamp = now;
    try {
      localStorage.setItem('invitaStudio_guests_v2', JSON.stringify(this.guests));
      localStorage.setItem('invitaStudio_updatedAt_v2', String(now));
    } catch (e) {}
    this.populatePreviewGuestSelector();
    this.renderGuestsDashboard();
    this.showToast('Invitado quitado de la lista');

    try {
      const res = await this.fetchWithTimeout(
        `${this.apiBaseUrl}/api/guests/delete`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: guestId, name: target ? target.name : '' })
        },
        6000
      );
      if (res && res.ok) {
        const data = await res.json();
        if (data && data.updatedAt) {
          this.lastServerTimestamp = data.updatedAt;
          try {
            localStorage.setItem('invitaStudio_updatedAt_v2', String(data.updatedAt));
          } catch (e) {}
        }
      }
    } catch (e) {}
  }

  async clearAllGuests() {
    if (!this.guests.length) return;
    if (!confirm('¿Querés vaciar toda la lista de invitados actual para empezar tu lista desde cero?')) return;
    this.guests = [];
    this.simulatedGuestId = '';
    const now = Date.now();
    this.lastServerTimestamp = now;
    try {
      localStorage.setItem('invitaStudio_guests_v2', JSON.stringify([]));
      localStorage.setItem('invitaStudio_updatedAt_v2', String(now));
    } catch (e) {}
    this.populatePreviewGuestSelector();
    this.renderGuestsDashboard();
    this.renderInvitation();
    this.showToast('🧹 Lista de invitados limpia y lista para tus pases');

    try {
      const res = await this.fetchWithTimeout(
        `${this.apiBaseUrl}/api/guests/clear`,
        { method: 'POST' },
        8000
      );
      if (res && res.ok) {
        const data = await res.json();
        if (data && data.updatedAt) {
          this.lastServerTimestamp = data.updatedAt;
          try {
            localStorage.setItem('invitaStudio_updatedAt_v2', String(data.updatedAt));
          } catch (e) {}
        }
      }
    } catch (e) {}
  }

  async syncCloudRsvpsNow(silent = false) {
    if (this.isGuestLinkMode || this.isStaticPagesMode) return;
    const btn = !silent ? document.getElementById('btnSyncCloudRsvp') : null;
    const prevText = btn ? btn.textContent : '';
    if (btn) {
      btn.disabled = true;
      btn.textContent = '⏳ Sincronizando...';
    }
    try {
      const res = await this.fetchWithTimeout(
        `${this.apiBaseUrl}/api/guests/sync-cloud`,
        { method: 'POST' },
        8000
      );
      if (res && res.ok) {
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.guests)) {
          this.guests = data.guests.map(g => this.normalizeGuestRecord(g));
          if (data.updatedAt) {
            this.lastServerTimestamp = data.updatedAt;
            try {
              localStorage.setItem('invitaStudio_guests_v2', JSON.stringify(this.guests));
              localStorage.setItem('invitaStudio_updatedAt_v2', String(data.updatedAt));
            } catch (e) {}
          }
          this.populatePreviewGuestSelector();
          this.renderGuestsDashboard();
          if (!silent) {
            this.showToast(
              data.imported > 0
                ? `🎉 ¡${data.imported} confirmación(es) sincronizada(s) desde la web!`
                : '☁️ Lista al día con la web'
            );
          }
        }
      } else if (!silent) {
        this.showToast('No se pudo sincronizar con la nube en este momento', 'error');
      }
    } catch (e) {
      if (!silent) {
        this.showToast('No se pudo conectar con el servidor local para sincronizar', 'error');
      }
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = prevText || '☁️ Sincronizar Web';
      }
    }
  }

  openNewGuestModal() {
    document.getElementById('newGuestName').value = '';
    document.getElementById('newGuestMax').value = '2';
    document.getElementById('newGuestTable').value = 'Mesa 1';
    document.getElementById('newGuestPhone').value = '';
    document.getElementById('newGuestModal').classList.remove('hidden');
  }

  saveNewGuestPass(event) {
    event.preventDefault();
    const name = document.getElementById('newGuestName').value.trim();
    const maxPasses = parseInt(document.getElementById('newGuestMax').value || '2', 10);
    const table = document.getElementById('newGuestTable').value.trim() || 'Por asignar';
    const phone = document.getElementById('newGuestPhone').value.trim();

    if (!name) return;
    this.guests.unshift({
      id: 'g_' + Date.now(),
      name,
      status: 'pending',
      maxPasses,
      adults: 0,
      kids: 0,
      attendeesDiet: [],
      song: '',
      message: '',
      table,
      phone,
      updatedAt: 'Pase creado'
    });

    document.getElementById('newGuestModal').classList.add('hidden');
    this.saveToStorage(true);
    this.populatePreviewGuestSelector();
    this.renderGuestsDashboard();
    this.showToast(`🎟️ Pase creado para ${name} (${maxPasses} lugares)`);
  }

  openBulkImportModal() {
    document.getElementById('bulkImportModal').classList.remove('hidden');
  }

  handleBulkFileSelect(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      document.getElementById('bulkImportTextarea').value = e.target.result;
    };
    reader.readAsText(file);
  }

  processBulkImport() {
    const raw = document.getElementById('bulkImportTextarea').value.trim();
    if (!raw) return;

    const lines = raw.split(/\r?\n/).filter(l => l.trim());
    let importedCount = 0;

    lines.forEach(line => {
      const parts = line.split(/[;,]/).map(p => p.trim());
      const name = parts[0];
      if (!name || name.toLowerCase() === 'nombre') return;
      const maxPasses = parseInt(parts[1] || '2', 10) || 2;
      const table = parts[2] || 'Por asignar';

      this.guests.unshift({
        id: 'g_' + Date.now() + '_' + importedCount,
        name,
        status: 'pending',
        maxPasses,
        adults: 0,
        kids: 0,
        attendeesDiet: [],
        song: '',
        message: '',
        table,
        phone: '',
        updatedAt: 'Importado'
      });
      importedCount++;
    });

    document.getElementById('bulkImportTextarea').value = '';
    document.getElementById('bulkImportModal').classList.add('hidden');
    this.saveToStorage(true);
    this.populatePreviewGuestSelector();
    this.renderGuestsDashboard();
    this.showToast(`📥 ¡${importedCount} familias/invitados sumados a la lista!`);
  }

  exportGuestCSV() {
    const headers = [
      'Grupo Familiar / Invitado',
      'Estado RSVP',
      'Cupo Maximo',
      'Total Confirmados',
      'Adultos',
      'Ninos',
      'Resumen Menus Familia',
      'Detalle Individual por Integrante',
      'Mesa Asignada',
      'Cancion Sugerida DJ',
      'WhatsApp',
      'Mensaje / Notas'
    ];

    const escapeCsv = val => `"${String(val ?? '').replace(/"/g, '""')}"`;

    const rows = this.guests.map(g => {
      const total = g.status === 'confirmed' ? (g.adults || 0) + (g.kids || 0) : 0;
      const statusText = g.status === 'confirmed' ? 'Confirmado' : g.status === 'declined' ? 'No asiste' : 'Pendiente';
      const detailPerPerson = (g.attendeesDiet || [])
        .map(a => `${a.name} (${a.type === 'kid' ? 'Menor' : 'Adulto'}): ${a.diet}`)
        .join(' | ');

      return [
        g.name,
        statusText,
        g.maxPasses,
        total,
        g.adults || 0,
        g.kids || 0,
        this.formatFamilyDietarySummary(g),
        detailPerPerson || '—',
        g.table || '',
        g.song || '',
        g.phone || '',
        g.message || ''
      ]
        .map(escapeCsv)
        .join(';');
    });

    const csvContent = '\uFEFF' + [headers.join(';'), ...rows].join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Planilla_SalonyCatering_${this.state.title.replace(/\s+/g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    this.showToast('📊 Planilla Excel (.CSV) descargada');
  }

  printEventReport() {
    const s = this.state;
    const confirmedGuests = this.guests.filter(g => g.status === 'confirmed');
    let totalSeats = 0;
    let totalAdults = 0;
    let totalKids = 0;
    const dietTotals = {};

    confirmedGuests.forEach(g => {
      totalSeats += (g.adults || 0) + (g.kids || 0);
      totalAdults += g.adults || 0;
      totalKids += g.kids || 0;
      (g.attendeesDiet || []).forEach(a => {
        dietTotals[a.diet] = (dietTotals[a.diet] || 0) + 1;
      });
    });

    const dietSummaryHtml = Object.entries(dietTotals)
      .map(([diet, cnt]) => `<span style="display:inline-block;margin:4px 6px 4px 0;padding:5px 12px;border-radius:99px;background:#faf3eb;border:1px solid #decbb6;font-size:12px;"><strong>${cnt}</strong> × ${diet}</span>`)
      .join('');

    const rowsHtml = this.guests
      .slice()
      .sort((a, b) => (a.table || 'Z').localeCompare(b.table || 'Z'))
      .map(g => {
        const seats = g.status === 'confirmed' ? (g.adults || 0) + (g.kids || 0) : 0;
        const statusLbl = g.status === 'confirmed' ? '✓ Confirmado' : g.status === 'declined' ? '✕ No asiste' : '⏳ Pendiente';
        const peopleStr = (g.attendeesDiet || []).map(a => `${a.name} (<em>${a.diet}</em>)`).join(', ') || '—';
        return `
          <tr>
            <td style="padding:8px 10px;border-bottom:1px solid #eee4d8;">☐ <strong>${g.name}</strong></td>
            <td style="padding:8px 10px;border-bottom:1px solid #eee4d8;">${g.table || 'Por asignar'}</td>
            <td style="padding:8px 10px;border-bottom:1px solid #eee4d8;">${statusLbl}</td>
            <td style="padding:8px 10px;border-bottom:1px solid #eee4d8;text-align:center;"><strong>${seats}</strong> / ${g.maxPasses}</td>
            <td style="padding:8px 10px;border-bottom:1px solid #eee4d8;font-size:11px;">${peopleStr}</td>
          </tr>
        `;
      })
      .join('');

    const songsHtml = this.guests
      .filter(g => g.song && g.song.trim())
      .map(g => `<li style="margin-bottom:4px;">🎵 <strong>${g.song}</strong> <span style="color:#7d6e65;">(sugerido por ${g.name})</span></li>`)
      .join('');

    const reportWindow = window.open('', '_blank');
    if (!reportWindow) {
      this.showToast('Habilitá las ventanas emergentes para imprimir el reporte', 'error');
      return;
    }

    reportWindow.document.write(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8" />
        <title>Reporte de Recepción y Catering — ${s.title}</title>
        <style>
          body { font-family: 'Segoe UI', -apple-system, sans-serif; color: #3b302b; background: #fffdf9; padding: 28px; max-width: 960px; margin: 0 auto; }
          h1, h2, h3 { font-family: Georgia, serif; margin: 0 0 6px 0; color: #3b302b; }
          .card { background: #ffffff; border: 1px solid #e5d9ca; border-radius: 16px; padding: 16px 20px; margin-bottom: 18px; }
          table { width: 100%; border-collapse: collapse; font-size: 12px; }
          th { text-align: left; padding: 10px; background: #faf6f0; border-bottom: 2px solid #dfd2c3; font-size: 11px; text-transform: uppercase; color: #7d6e65; }
          @media print { .no-print { display: none !important; } body { padding: 0; background: #fff; } }
        </style>
      </head>
      <body>
        <div class="no-print" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;padding:12px 16px;background:#f4ede4;border-radius:12px;">
          <span style="font-size:13px;font-weight:600;">🖨️ Planilla Lista para Imprimir o Guardar como PDF</span>
          <button onclick="window.print()" style="background:#c87a65;color:#fff;border:none;padding:8px 18px;border-radius:8px;font-weight:700;cursor:pointer;">Imprimir / Guardar PDF</button>
        </div>

        <div class="card">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#b56752;font-weight:700;">${s.badge}</div>
          <h1 style="font-size:28px;">${s.title} — Planilla de Recepción & Catering</h1>
          <p style="font-size:13px;color:#6e5f55;margin:4px 0 0 0;">📅 ${s.dateDisplay} &nbsp;•&nbsp; 📍 ${s.partyName} (${s.partyAddress})</p>
        </div>

        <div class="card">
          <h3 style="font-size:16px;margin-bottom:8px;">🍽️ Resumen General de Cubiertos y Platos por Menú</h3>
          <p style="font-size:13px;margin:0 0 10px 0;">
            <strong>Total Confirmados: ${totalSeats} cubiertos</strong> (${totalAdults} adultos + ${totalKids} niños) &nbsp;|&nbsp;
            Familias/Grupos en lista: ${this.guests.length}
          </p>
          <div>${dietSummaryHtml || '<em>Sin menús confirmados aún</em>'}</div>
        </div>

        <div class="card">
          <h3 style="font-size:16px;margin-bottom:10px;">📋 Control de Ingreso en Puerta, Mesas y Menús Individuales</h3>
          <table>
            <thead>
              <tr>
                <th>Check-in / Familia</th>
                <th>Mesa</th>
                <th>Estado</th>
                <th style="text-align:center;">Lugares</th>
                <th>Desglose Individual de Menús</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>

        ${songsHtml ? `<div class="card"><h3 style="font-size:16px;margin-bottom:8px;">🎵 Playlist Sugerida para el DJ</h3><ul style="margin:0;padding-left:18px;font-size:12px;">${songsHtml}</ul></div>` : ''}
      </body>
      </html>
    `);
    reportWindow.document.close();
  }

  exportDjPlaylist() {
    const songs = this.guests
      .filter(g => g.song && g.song.trim())
      .map((g, i) => `${i + 1}. ${g.song} (Pedido por: ${g.name})`);

    if (!songs.length) {
      this.showToast('Todavía no hay canciones sugeridas', 'error');
      return;
    }

    const text = `🎵 PLAYLIST COLABORATIVA PARA EL DJ — ${this.state.title}\n==================================================\n\n` + songs.join('\n');
    this.copyToClipboard(text, '🎵 Lista de canciones copiada al portapapeles');
  }

  // ==========================================================================
  // GENERADOR DE CÓDIGOS QR REALES ESCANEABLES (ISO-18004) & COMPARTIR
  // ==========================================================================

  getRealNetworkBaseUrl(forceLan = false) {
    if (forceLan) {
      return `${this.lanBaseUrl.replace(/\/+$/, '')}/`;
    }
    if (this.customShareUrl && this.customShareUrl.trim().startsWith('http')) {
      return this.customShareUrl.trim().split('?')[0];
    }
    if (this.qrTargetMode === 'invitation-tunnel') {
      if (this.publicTunnelUrl && this.publicTunnelUrl.startsWith('http')) {
        return `${this.publicTunnelUrl.replace(/\/+$/, '')}/`;
      }
      return `${this.lanBaseUrl.replace(/\/+$/, '')}/`;
    }
    if (this.state && this.state.githubPagesUrl && this.state.githubPagesUrl.startsWith('http')) {
      return `${this.state.githubPagesUrl.replace(/\/+$/, '')}/`;
    }
    if (this.publicTunnelUrl && this.publicTunnelUrl.startsWith('http')) {
      return `${this.publicTunnelUrl.replace(/\/+$/, '')}/`;
    }
    const loc = window.location;
    if (loc.protocol === 'file:' || loc.origin === 'null' || loc.hostname === 'localhost' || loc.hostname === '127.0.0.1') {
      return `${this.lanBaseUrl.replace(/\/+$/, '')}/`;
    }
    return loc.origin + loc.pathname;
  }

  getGeneralShareUrl(forceLan = false) {
    if (!forceLan && this.customShareUrl && this.customShareUrl.trim().startsWith('http')) {
      return this.customShareUrl.trim();
    }
    const base = this.getRealNetworkBaseUrl(forceLan);
    if (/\.github\.io\//i.test(base) || /\/docs\//i.test(base)) {
      return base;
    }
    const slug = this.slugifyEventTitle(this.state.eventSlug || this.state.title);
    return `${base.replace(/\/+$/, '')}/${slug}`;
  }

  getGuestPersonalizedUrl(guest) {
    const base = this.getRealNetworkBaseUrl();
    const paramsObj = {
      gid: guest.id,
      guest: guest.name,
      max: guest.maxPasses
    };
    if (guest.table && guest.table !== 'Por asignar') {
      paramsObj.tbl = guest.table;
    }
    if (!/\.github\.io\//i.test(base) && !/\/docs\//i.test(base)) {
      paramsObj.mode = 'guest';
    }
    const params = new URLSearchParams(paramsObj);
    return `${base}?${params.toString()}`;
  }

  /**
   * Genera un canvas QR 100% centrado matemáticamente (corrige el desplazamiento superior-izquierdo de QRious).
   */
  createCenteredQrCanvas(rawText, size = 180, padRatio = 0.075) {
    const cleanText = (rawText || 'https://wa.me/').trim();
    const outCanvas = document.createElement('canvas');
    outCanvas.width = size;
    outCanvas.height = size;
    const outCtx = outCanvas.getContext('2d');
    outCtx.fillStyle = '#ffffff';
    outCtx.fillRect(0, 0, size, size);

    if (window.QRious) {
      const hiResSize = 420;
      const tempCanvas = document.createElement('canvas');
      new QRious({
        element: tempCanvas,
        value: cleanText,
        size: hiResSize,
        level: 'M',
        padding: 0,
        background: '#ffffff',
        foreground: '#1e1612'
      });

      const tempCtx = tempCanvas.getContext('2d');
      const imgData = tempCtx.getImageData(0, 0, hiResSize, hiResSize).data;
      let minX = hiResSize;
      let minY = hiResSize;
      let maxX = 0;
      let maxY = 0;

      for (let y = 0; y < hiResSize; y++) {
        for (let x = 0; x < hiResSize; x++) {
          const idx = (y * hiResSize + x) * 4;
          if (imgData[idx] < 128) {
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (maxX >= minX && maxY >= minY) {
        const qrW = maxX - minX + 1;
        const qrH = maxY - minY + 1;
        const pad = Math.round(size * padRatio);
        const drawSize = size - pad * 2;
        const offsetX = Math.round((size - drawSize) / 2);
        const offsetY = Math.round((size - drawSize) / 2);

        outCtx.imageSmoothingEnabled = false;
        outCtx.drawImage(tempCanvas, minX, minY, qrW, qrH, offsetX, offsetY, drawSize, drawSize);
        return outCanvas;
      }
    }
    return outCanvas;
  }

  /**
   * Renderiza un código QR 100% real, nítido, centrado y escaneable por cualquier cámara iOS/Android
   * usando QRious (Canvas ISO-18004 con zona de silencio blanca simétrica y alto contraste).
   */
  renderRealQrCode(container, rawText, size = 180) {
    if (!container) return;
    container.innerHTML = '';
    const cleanText = (rawText || 'https://wa.me/').trim();

    if (window.QRious) {
      const canvas = this.createCenteredQrCanvas(cleanText, size, 0.075);
      container.appendChild(canvas);
      return canvas;
    } else if (window.QRCode) {
      // Fallback seguro en ASCII para evitar bug de UTF-8 de qrcodejs
      const safeAscii = encodeURI(cleanText);
      new QRCode(container, {
        text: safeAscii,
        width: size,
        height: size,
        colorDark: '#1e1612',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
      });
      return container.querySelector('canvas') || container.querySelector('img');
    }
  }

  computeQrTargetUrlAndCaption() {
    const s = this.state;
    const mode = this.qrTargetMode || 'invitation';

    if (mode === 'whatsapp') {
      const phone = this.formatWhatsappPhone(s.organizerWhatsapp || s.salonWhatsapp);
      const text = `¡Hola! Quiero confirmar mi asistencia para ${s.title} (${s.dateDisplay}).`;
      const url = phone
        ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
        : `https://wa.me/?text=${encodeURIComponent(text)}`;
      return {
        url,
        caption: 'Escaneá con tu cámara para confirmar asistencia directo por WhatsApp'
      };
    }

    if (mode === 'album') {
      const url = (s.albumUrl && s.albumUrl.startsWith('http')) ? s.albumUrl : 'https://photos.google.com';
      return {
        url,
        caption: 'Escaneá en tu mesa para subir y ver las fotos del evento en vivo'
      };
    }

    if (mode === 'maps') {
      const query = `${s.partyName} ${s.partyAddress}`.trim();
      const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
      return {
        url,
        caption: `Escaneá para abrir la ubicación de ${s.partyName} en Google Maps`
      };
    }

    if (mode === 'invitation-lan') {
      return {
        url: this.getGeneralShareUrl(true),
        caption: 'Escaneá conectado al mismo Wi-Fi para abrir la invitación en red local'
      };
    }

    if (mode === 'invitation-tunnel') {
      return {
        url: this.getGeneralShareUrl(false),
        caption: 'Vista previa en vivo desde tu PC (túnel temporal activo)'
      };
    }

    // Default: invitation (usa GitHub Pages permanente si está publicado, o Túnel HTTPS / Red Local)
    return {
      url: this.getGeneralShareUrl(false),
      caption: this.state && this.state.githubPagesUrl
        ? 'Escaneá con tu celular (QR permanente 24/7 en GitHub Pages)'
        : 'Escaneá con la cámara de tu celular (Wi-Fi o 4G/5G) para abrir la invitación interactiva'
    };
  }

  setQrTargetMode(mode) {
    this.qrTargetMode = mode;
    const { url, caption } = this.computeQrTargetUrlAndCaption();
    const urlInp = document.getElementById('qrEncodedUrlInput');
    if (urlInp) urlInp.value = url;
    const capEl = document.getElementById('qrCardCaption');
    if (capEl) capEl.textContent = caption;
    this.renderRealQrCode(document.getElementById('shareQrCanvas'), url, 180);
  }

  renderCustomQrFromInput(customUrl) {
    const url = (customUrl || '').trim();
    if (!url) return;
    this.renderRealQrCode(document.getElementById('shareQrCanvas'), url, 180);
  }

  onCustomShareUrlEdit(val) {
    this.customShareUrl = val;
    if (this.qrTargetMode && this.qrTargetMode.startsWith('invitation')) {
      this.setQrTargetMode(this.qrTargetMode);
    }
  }

  openQrTargetUrl() {
    let url = document.getElementById('qrEncodedUrlInput')?.value || this.getGeneralShareUrl();
    // Si el estudio fue abierto como archivo local y el servidor aún no está activo, evitar ERR_CONNECTION_REFUSED
    if (
      !this.serverOnline &&
      window.location.protocol === 'file:' &&
      (url.includes('192.168.') || url.includes('localhost'))
    ) {
      url = `${window.location.href.split('?')[0]}?mode=guest`;
    }
    window.open(url, '_blank');
  }

  copyGuestPassUrl(guestId) {
    const g = this.guests.find(x => x.id === guestId);
    if (!g) return;
    const url = this.getGuestPersonalizedUrl(g);
    this.copyToClipboard(url, `🔗 Enlace personalizado para ${g.name} copiado`);
  }

  sendGuestWhatsapp(guestId) {
    const g = this.guests.find(x => x.id === guestId);
    if (!g) return;
    const url = this.getGuestPersonalizedUrl(g);
    const msg = `✨ ¡Hola *${g.name}*! Con mucha alegría te compartimos tu invitación especial para *${this.state.title}* (${this.state.dateDisplay}).\n\n🎟️ Hemos reservado *${g.maxPasses} ${g.maxPasses === 1 ? 'lugar' : 'lugares'}* para ustedes.\n\n💌 *RECIBÍ TU INVITACIÓN EXCLUSIVA AQUÍ:*\n👉 ${url}`;
    const phoneClean = this.formatWhatsappPhone(g.phone);
    const waUrl = phoneClean
      ? `https://wa.me/${phoneClean}?text=${encodeURIComponent(msg)}`
      : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, '_blank');
  }

  showGuestQrPass(guestId) {
    const g = this.guests.find(x => x.id === guestId);
    if (!g) return;
    this.lastActivePassGuestId = g.id;
    document.getElementById('passEventTitle').textContent = this.state.title;
    document.getElementById('passGuestName').textContent = g.name;
    const seats = g.status === 'confirmed' ? g.adults + g.kids : g.maxPasses;
    document.getElementById('passGuestDetails').textContent = `${seats} ${seats === 1 ? 'Lugar' : 'Lugares'} • ${g.table || 'Mesa en recepción'}`;
    const dietSummary = this.formatFamilyDietarySummary(g);
    document.getElementById('passGuestDiet').textContent = dietSummary;

    const qrBox = document.getElementById('passQrBox');
    const passUrl = this.getGuestPersonalizedUrl(g);
    this.renderRealQrCode(qrBox, passUrl, 165);

    document.getElementById('qrPassModal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  downloadPassQrImage() {
    const canvas = document.querySelector('#passQrBox canvas');
    const img = document.querySelector('#passQrBox img');
    const src = canvas ? canvas.toDataURL('image/png') : (img ? img.src : '');
    if (!src) return;
    const g = this.guests.find(x => x.id === this.lastActivePassGuestId);
    const guestSlug = (g ? g.name : 'Invitado').replace(/\s+/g, '_');
    const a = document.createElement('a');
    a.href = src;
    a.download = `Pase_QR_${guestSlug}.png`;
    a.click();
    this.showToast('🎟️ Pase QR descargado en PNG');
  }

  updateShareSection() {
    const s = this.state;
    const shareUrl = this.getGeneralShareUrl();
    const input = document.getElementById('shareGeneralUrlInput');
    if (input) input.value = shareUrl;

    const statusBadge = document.getElementById('qrServerStatusBadge');
    if (statusBadge) {
      if (this.state && this.state.githubPagesUrl && this.qrTargetMode !== 'invitation-tunnel') {
        statusBadge.textContent = '● GitHub Pages Permanente';
        statusBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#e9f5ee] text-[#3b7559] border border-[#c5e3d2]';
      } else if (this.publicTunnelUrl) {
        statusBadge.textContent = '● Online Turbo 4G/Wi-Fi + Red Local';
        statusBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#e9f5ee] text-[#3b7559] border border-[#c5e3d2]';
      } else if (this.serverOnline) {
        statusBadge.textContent = '● Servidor Red Local Activo';
        statusBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#e9f5ee] text-[#3b7559] border border-[#c5e3d2]';
      } else {
        statusBadge.textContent = '● Modo Local';
        statusBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#fbf3e6] text-[#9c6d32] border border-[#ebd7b7]';
      }
    }

    document.getElementById('waPreviewTitle').textContent = `💌 RECIBÍ TU INVITACIÓN — ${s.badge} • ${s.title}`;
    document.getElementById('waPreviewText').textContent = `${s.dateDisplay} • ${s.partyName} — 💌 RECIBÍ TU INVITACIÓN AQUÍ: 👉 ${shareUrl}`;

    document.getElementById('qrCardBadge').textContent = s.badge;
    document.getElementById('qrCardTitle').textContent = s.title;

    const { url, caption } = this.computeQrTargetUrlAndCaption();
    const qrInput = document.getElementById('qrEncodedUrlInput');
    if (qrInput) qrInput.value = url;
    const capEl = document.getElementById('qrCardCaption');
    if (capEl) capEl.textContent = caption;

    this.renderRealQrCode(document.getElementById('shareQrCanvas'), url, 180);
    this.syncGithubInputsFromStatus();
  }

  slugifyEventTitle(str) {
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

  sanitizeGithubRepoName(str) {
    const cleaned = String(str || '')
      .trim()
      .replace(/^\/+|\/+$/g, '')
      .replace(/\.git$/i, '')
      .replace(/[^A-Za-z0-9._-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 100);
    return cleaned || 'invitaciones';
  }

  async fetchGithubStatus() {
    if (this.isGuestLinkMode || this.isStaticPagesMode) return;
    try {
      const res = await this.fetchWithTimeout(`${this.apiBaseUrl}/api/github/status`, {}, 5000);
      if (res && res.ok) {
        const data = await res.json();
        const published = Array.isArray(data.publishedEvents) ? data.publishedEvents : [];
        this.githubStatus = {
          username: data.username || this.githubStatus.username || 'shisasjef',
          repo: data.repo || this.githubStatus.repo || 'invitaciones',
          publishedEvents: published,
          hasOriginRemote: Boolean(data.hasOriginRemote),
          hasDesktopApp: Boolean(data.hasDesktopApp)
        };
        if (!this.state.githubPagesUrl && published.length) {
          const targetSlug = this.slugifyEventTitle(this.state.eventSlug || this.state.title);
          const matched = published.find(ev => ev && ev.slug === targetSlug && ev.publicUrl);
          if (matched) {
            this.state.githubPagesUrl = matched.publicUrl;
            this.updateShareSection();
            return;
          }
        }
        this.syncGithubInputsFromStatus();
      }
    } catch (e) {}
  }

  syncGithubInputsFromStatus() {
    const userInp = document.getElementById('ghUsernameInput');
    const repoInp = document.getElementById('ghRepoInput');
    const slugInp = document.getElementById('ghEventSlugInput');
    const statusBadge = document.getElementById('ghPublishStatusBadge');
    const guideBox = document.getElementById('ghPublishGuideBox');

    if (
      userInp &&
      this.githubStatus.username &&
      (!userInp.value || (this.githubStatus.hasOriginRemote && document.activeElement !== userInp))
    ) {
      userInp.value = this.githubStatus.username;
    }
    if (
      repoInp &&
      this.githubStatus.repo &&
      (!repoInp.value || (this.githubStatus.hasOriginRemote && document.activeElement !== repoInp))
    ) {
      repoInp.value = this.githubStatus.repo;
    }
    if (slugInp) {
      if (!this.state.eventSlug) {
        this.state.eventSlug = this.slugifyEventTitle(this.state.title);
      }
      if (document.activeElement !== slugInp) {
        slugInp.value = this.state.eventSlug;
      }
    }

    if (statusBadge) {
      if (this.state && this.state.githubPagesUrl) {
        statusBadge.textContent = this.githubStatus.hasOriginRemote
          ? '● Publicado en GitHub Pages'
          : '● Listo para subir en GitHub Desktop';
        statusBadge.className = 'px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#e9f5ee] text-[#3b7559] border border-[#c5e3d2] self-start sm:self-center shrink-0';
      } else {
        statusBadge.textContent = 'Sin publicar aún';
        statusBadge.className = 'px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#fbf3e6] text-[#9c6d32] border border-[#ebd7b7] self-start sm:self-center shrink-0';
      }
    }

    if (guideBox) {
      if (!this.githubStatus.hasOriginRemote && this.githubStatus.publishedEvents.length > 0) {
        guideBox.classList.remove('hidden');
      }
    }

    this.updateGithubPreviewUrl();
    this.renderPublishedEventsList();
  }

  onEventSlugInput(val) {
    const clean = String(val || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+/g, '');
    this.state.eventSlug = clean;
    this.state.slugManuallyEdited = true;
    this.updateGithubPreviewUrl();
  }

  updateGithubPreviewUrl() {
    const user = (document.getElementById('ghUsernameInput')?.value || this.githubStatus.username || '').replace(/^@/, '').trim();
    const repo = this.sanitizeGithubRepoName(document.getElementById('ghRepoInput')?.value || this.githubStatus.repo || 'invitaciones');
    const slug = this.slugifyEventTitle(document.getElementById('ghEventSlugInput')?.value || this.state.eventSlug || this.state.title);
    const previewEl = document.getElementById('ghComputedUrlPreview');
    const fullUrl = user ? `https://${user.toLowerCase()}.github.io/${repo}/${slug}/` : `https://tu-usuario.github.io/${repo}/${slug}/`;
    if (previewEl) {
      previewEl.textContent = fullUrl;
    }
    return fullUrl;
  }

  async publishToGithubPages() {
    const btn = document.getElementById('btnPublishGithub');
    const username = (document.getElementById('ghUsernameInput')?.value || '').replace(/^@/, '').trim();
    const repo = this.sanitizeGithubRepoName(document.getElementById('ghRepoInput')?.value || this.githubStatus.repo || 'invitaciones');
    const slug = this.slugifyEventTitle(document.getElementById('ghEventSlugInput')?.value || this.state.eventSlug || this.state.title);

    if (!username) {
      this.showToast('Ingresá tu usuario de GitHub antes de publicar', 'error');
      return;
    }

    const prevText = btn ? btn.textContent : '';
    if (btn) {
      btn.disabled = true;
      btn.textContent = '⏳ Generando y guardando...';
    }

    try {
      await this.flushSaveNow();
      const res = await this.fetchWithTimeout(
        `${this.apiBaseUrl}/api/github/publish`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, repo, slug })
        },
        40000
      );
      const data = await res.json();
      if (!res.ok || !data.ok) {
        this.showToast(data.error || 'Error al generar el sitio para GitHub Pages', 'error');
        return;
      }

      this.state.eventSlug = data.slug;
      this.state.githubPagesUrl = data.publicUrl;
      this.customShareUrl = '';
      this.githubStatus.username = username;
      this.githubStatus.repo = repo;
      this.githubStatus.publishedEvents = Array.isArray(data.publishedEvents) ? data.publishedEvents : [];
      if (data.pushed) {
        this.githubStatus.hasOriginRemote = true;
      }

      const slugInp = document.getElementById('ghEventSlugInput');
      if (slugInp) slugInp.value = data.slug;

      const guideBox = document.getElementById('ghPublishGuideBox');
      if (guideBox) {
        if (data.needsDesktopPush || data.needsInitialPublish) {
          guideBox.classList.remove('hidden');
        } else {
          guideBox.classList.add('hidden');
        }
      }

      this.saveToStorage(true);
      this.updateShareSection();

      if (data.pushed) {
        this.showToast(`🚀 ¡Publicado y subido a GitHub Pages (${data.slug})!`);
      } else {
        this.showToast(`✅ Carpeta docs/${data.slug}/ lista. Subila con GitHub Desktop.`);
      }
    } catch (e) {
      this.showToast('No se pudo conectar con el servidor local para publicar', 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = prevText || '🚀 Publicar / Actualizar esta Fiesta en GitHub';
      }
    }
  }

  async openGithubDesktop() {
    try {
      const res = await this.fetchWithTimeout(
        `${this.apiBaseUrl}/api/github/open-desktop`,
        { method: 'POST' },
        5000
      );
      if (res && res.ok) {
        this.showToast('🖥️ Abriendo GitHub Desktop...');
      } else {
        this.showToast('Abrí GitHub Desktop desde tu menú Inicio y elegí esta carpeta', 'error');
      }
    } catch (e) {
      this.showToast('No se pudo abrir GitHub Desktop automáticamente', 'error');
    }
  }

  async deletePublishedEvent(slug) {
    if (!slug || !confirm(`¿Quitar la invitación "${slug}" de GitHub Pages?`)) return;
    try {
      const res = await this.fetchWithTimeout(
        `${this.apiBaseUrl}/api/github/delete-event`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug })
        },
        15000
      );
      const data = await res.json();
      if (res.ok && data.ok) {
        this.githubStatus.publishedEvents = Array.isArray(data.publishedEvents) ? data.publishedEvents : [];
        if (this.state.eventSlug === slug) {
          this.state.githubPagesUrl = '';
          this.saveToStorage(true);
        }
        this.updateShareSection();
        this.showToast(`🗑️ Fiesta "${slug}" quitada de /docs`);
      }
    } catch (e) {
      this.showToast('No se pudo eliminar la fiesta publicada', 'error');
    }
  }

  renderPublishedEventsList() {
    const container = document.getElementById('ghPublishedEventsList');
    if (!container) return;
    const events = Array.isArray(this.githubStatus.publishedEvents) ? this.githubStatus.publishedEvents : [];
    if (!events.length) {
      container.innerHTML = `<span class="text-[11px] text-[#8c7b70]">Todavía no generaste ninguna carpeta de fiesta en /docs.</span>`;
      return;
    }
    const esc = v => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    container.innerHTML = events
      .map(ev => {
        const isCurrent = this.state && this.state.eventSlug === ev.slug;
        return `
          <div class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-[11px] ${
            isCurrent
              ? 'bg-[#f9ece8] border-[#c87a65] text-[#3b302b]'
              : 'bg-[#fcf9f5] border-[#e5d9ca] text-[#5c4d44]'
          }">
            <span class="font-bold">${esc(ev.title || ev.slug)}</span>
            <code class="text-[10px] text-[#b56752]">/${esc(ev.slug)}/</code>
            ${
              ev.publicUrl
                ? `<button type="button" onclick="app.copyToClipboard('${esc(ev.publicUrl)}', '🔗 Enlace de ${esc(ev.slug)} copiado')" class="px-1.5 py-0.5 rounded-lg bg-white hover:bg-[#e9f5ee] border border-[#e5d9ca] text-[10px] font-semibold text-[#3b7559]" title="Copiar enlace permanente">Link</button>`
                : ''
            }
            <a href="/docs/${esc(ev.slug)}/" target="_blank" class="px-1.5 py-0.5 rounded-lg bg-white hover:bg-[#f4ede4] border border-[#e5d9ca] text-[10px] font-semibold text-[#6e5f55]" title="Probar versión estática local">Ver</a>
            <button type="button" onclick="app.deletePublishedEvent('${esc(ev.slug)}')" class="px-1 text-[#c95b6b] font-bold hover:opacity-75" title="Quitar de /docs">×</button>
          </div>
        `;
      })
      .join('');
  }

  async reconnectPublicTunnel() {
    const statusBadge = document.getElementById('qrServerStatusBadge');
    if (statusBadge) {
      statusBadge.textContent = '● Renovando túnel...';
      statusBadge.className = 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#fbf3e6] text-[#9c6d32] border border-[#ebd7b7]';
    }
    this.showToast('🔄 Generando enlace público QR...');
    try {
      const res = await this.fetchWithTimeout(
        `${this.apiBaseUrl}/api/tunnel/reconnect`,
        { method: 'POST' },
        11000
      );
      if (res && res.ok) {
        const data = await res.json();
        this.serverOnline = true;
        this.publicTunnelUrl = data.publicUrl || '';
        this.customShareUrl = '';
        this.updateShareSection();
        if (this.publicTunnelUrl) {
          this.showToast('✅ Enlace QR público actualizado y activo');
        } else {
          this.showToast('⚠️ Túnel aún conectando, aguardá unos segundos', 'error');
        }
        return;
      }
    } catch (e) {
      // Fallback abajo
    }
    this.updateShareSection();
    this.showToast('No se pudo renovar el túnel en este momento', 'error');
  }

  copyGeneralShareUrl() {
    const val = document.getElementById('shareGeneralUrlInput').value;
    this.copyToClipboard(val, '🔗 Enlace de la invitación copiado');
  }

  sendGeneralWhatsapp() {
    const shareUrl = document.getElementById('shareGeneralUrlInput')?.value || this.getGeneralShareUrl();
    const s = this.state;
    const msg = `✨ *${s.badge} — ${s.title}*\n${s.subtitle ? s.subtitle + '\n' : ''}📅 ${s.dateDisplay}\n📍 ${s.partyName}\n\n💌 *RECIBÍ TU INVITACIÓN AQUÍ:*\n👉 ${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  }

  async shortenCurrentShareUrl() {
    const btn = document.getElementById('btnShortenShareUrl');
    const prevCustom = this.customShareUrl;
    if (this.customShareUrl && /(is\.gd|tinyurl\.com)\//i.test(this.customShareUrl)) {
      this.customShareUrl = '';
    }
    const rawUrl = this.getGeneralShareUrl(false);
    this.customShareUrl = prevCustom;

    if (!rawUrl || !rawUrl.startsWith('http')) {
      this.showToast('No hay una URL pública activa para acortar', 'error');
      return;
    }

    const prevText = btn ? btn.textContent : '';
    if (btn) {
      btn.disabled = true;
      btn.textContent = '⏳...';
    }
    try {
      const res = await this.fetchWithTimeout(
        `${this.apiBaseUrl}/api/shorten`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: rawUrl })
        },
        10000
      );
      const data = await res.json();
      if (!res.ok || !data.ok || !data.shortUrl) {
        this.showToast((data && data.error) || 'Publicá en GitHub Pages o usá un enlace público para acortarlo', 'error');
        return;
      }
      this.customShareUrl = data.shortUrl;
      this.updateShareSection();
      this.copyToClipboard(data.shortUrl, `🔗 Link corto copiado: ${data.shortUrl}`);
    } catch (e) {
      this.showToast('No se pudo conectar con el servidor para acortar', 'error');
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = prevText || '✨ Acortar';
      }
    }
  }

  async downloadClickablePdfInvite() {
    const targetUrl = (document.getElementById('shareGeneralUrlInput')?.value || this.getGeneralShareUrl() || '').trim();
    if (!targetUrl || !targetUrl.startsWith('http')) {
      this.showToast('Necesitás un enlace HTTP válido para incrustar en la tarjeta PDF', 'error');
      return;
    }

    const s = this.state || {};
    const isCarbon = s.theme === 'carbon';
    const pal = isCarbon
      ? {
          bg: '#09090b',
          cardBg: '#141418',
          border: '#52525b',
          badgeBg: '#27272a',
          badgeText: '#e4e4e7',
          title: '#ffffff',
          body: '#d4d4d8',
          btnBg: '#e4e4e7',
          btnText: '#09090b',
          muted: '#a1a1aa'
        }
      : {
          bg: '#faf6f0',
          cardBg: '#fffdf9',
          border: '#d8c3ae',
          badgeBg: '#f4e7de',
          badgeText: '#b56752',
          title: '#3b302b',
          body: '#6e5f55',
          btnBg: '#b56752',
          btnText: '#ffffff',
          muted: '#8c7b70'
        };

    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 1200;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, 800, 1200);

    // Tarjeta interior con marco doble
    ctx.fillStyle = pal.cardBg;
    ctx.fillRect(36, 36, 728, 1128);
    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 728, 1128);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(50, 50, 700, 1100);

    // Cargar portada opcional sin fallar por CORS o timeout
    let coverImg = null;
    if (s.coverImage) {
      try {
        const src = this.getDisplayImageUrl ? this.getDisplayImageUrl(s.coverImage) : s.coverImage;
        coverImg = await new Promise(resolve => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          const t = setTimeout(() => resolve(null), 2500);
          img.onload = () => {
            clearTimeout(t);
            resolve(img);
          };
          img.onerror = () => {
            clearTimeout(t);
            resolve(null);
          };
          img.src = src;
        });
      } catch (e) {
        coverImg = null;
      }
    }

    const cx = 400;
    const cy = 285;
    const radius = 155;
    if (coverImg && coverImg.naturalWidth > 0) {
      try {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        const scale = Math.max((radius * 2) / coverImg.naturalWidth, (radius * 2) / coverImg.naturalHeight);
        const dw = coverImg.naturalWidth * scale;
        const dh = coverImg.naturalHeight * scale;
        const fx = Number(s.focalX ?? 50) / 100;
        const fy = Number(s.focalY ?? 35) / 100;
        const dx = cx - radius - (dw - radius * 2) * fx;
        const dy = cy - radius - (dh - radius * 2) * fy;
        ctx.drawImage(coverImg, dx, dy, dw, dh);
        ctx.restore();
      } catch (e) {
        coverImg = null;
      }
    }
    if (!coverImg) {
      ctx.save();
      ctx.fillStyle = pal.badgeBg;
      ctx.beginPath();
      ctx.arc(cx, cy, 115, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.badgeText;
      ctx.font = 'bold 74px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((s.sealInitials || 'I').slice(0, 3), cx, cy + 4);
      ctx.restore();
    }

    ctx.strokeStyle = pal.border;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, coverImg ? radius + 4 : 119, 0, Math.PI * 2);
    ctx.stroke();

    // Badge
    const badgeText = String(s.badge || 'INVITACIÓN ESPECIAL').toUpperCase();
    ctx.font = 'bold 20px sans-serif';
    const bw = Math.min(540, ctx.measureText(badgeText).width + 64);
    ctx.fillStyle = pal.badgeBg;
    ctx.beginPath();
    ctx.roundRect(cx - bw / 2, 480, bw, 46, 23);
    ctx.fill();
    ctx.fillStyle = pal.badgeText;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, cx, 504);

    // Título con ajuste de líneas
    ctx.fillStyle = pal.title;
    ctx.font = 'bold 58px Georgia, serif';
    const titleWords = String(s.title || 'Mi Evento').split(/\s+/);
    const titleLines = [];
    let curLine = '';
    for (const w of titleWords) {
      const test = curLine ? `${curLine} ${w}` : w;
      if (ctx.measureText(test).width <= 620) {
        curLine = test;
      } else {
        if (curLine) titleLines.push(curLine);
        curLine = w;
      }
    }
    if (curLine) titleLines.push(curLine);
    let ty = 605;
    for (const line of titleLines.slice(0, 2)) {
      ctx.fillText(line, cx, ty);
      ty += 66;
    }

    // Fecha y lugar
    ctx.fillStyle = pal.body;
    ctx.font = '600 26px sans-serif';
    ctx.fillText(`📅 ${s.dateDisplay || ''}`.trim(), cx, 760);
    ctx.font = '500 24px sans-serif';
    ctx.fillText(`📍 ${s.partyName || ''}`.trim().slice(0, 48), cx, 808);

    // Botón principal clickeable
    ctx.fillStyle = pal.btnBg;
    ctx.beginPath();
    ctx.roundRect(110, 885, 580, 96, 48);
    ctx.fill();
    ctx.fillStyle = pal.btnText;
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('💌 RECIBÍ TU INVITACIÓN', cx, 935);

    ctx.fillStyle = pal.badgeText;
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('TOCÁ AQUÍ PARA ABRIR EL SOBRE Y CONFIRMAR', cx, 1028);

    ctx.fillStyle = pal.muted;
    ctx.font = '15px sans-serif';
    ctx.fillText('Invitación interactiva privada • Hacé clic en la tarjeta para abrirla', cx, 1110);

    // Convertir canvas a JPEG y armar PDF 1.4 con /Subtype /Link sobre toda la página
    let jpegDataUrl = '';
    try {
      jpegDataUrl = canvas.toDataURL('image/jpeg', 0.9);
    } catch (e) {
      this.showToast('No se pudo exportar la imagen de la tarjeta PDF', 'error');
      return;
    }
    const b64 = jpegDataUrl.split(',')[1];
    const binStr = atob(b64);
    const jpegBytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) {
      jpegBytes[i] = binStr.charCodeAt(i);
    }

    const safePdfUri = targetUrl
      .replace(/[\r\n\t\x00-\x1f]/g, '')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');

    const enc = new TextEncoder();
    const parts = [];
    let byteLen = 0;
    const pushBytes = arr => {
      parts.push(arr);
      byteLen += arr.length;
    };
    const pushText = str => pushBytes(enc.encode(str));

    // Cabecera PDF 1.4 + marca binaria
    pushBytes(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34, 0x0a, 0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

    const offsets = [0];
    const startObj = num => {
      offsets[num] = byteLen;
      pushText(`${num} 0 obj\n`);
    };

    startObj(1);
    pushText('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    startObj(2);
    pushText('<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

    startObj(3);
    pushText(
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 400 600] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R /Annots [6 0 R] >>\nendobj\n'
    );

    startObj(4);
    pushText(
      `<< /Type /XObject /Subtype /Image /Width 800 /Height 1200 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
    );
    pushBytes(jpegBytes);
    pushText('\nendstream\nendobj\n');

    const streamContent = 'q\n400 0 0 600 0 0 cm\n/Im0 Do\nQ\n';
    startObj(5);
    pushText(`<< /Length ${streamContent.length} >>\nstream\n${streamContent}endstream\nendobj\n`);

    startObj(6);
    pushText(
      `<< /Type /Annot /Subtype /Link /Rect [0 0 400 600] /Border [0 0 0] /A << /Type /Action /S /URI /URI (${safePdfUri}) >> >>\nendobj\n`
    );

    const xrefOffset = byteLen;
    pushText('xref\n0 7\n0000000000 65535 f \n');
    for (let i = 1; i <= 6; i++) {
      pushText(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    pushText(`trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

    const pdfBlob = new Blob(parts, { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(pdfBlob);
    const link = document.createElement('a');
    const slug = this.slugifyEventTitle(s.eventSlug || s.title);
    link.href = blobUrl;
    link.download = `Invitacion_${slug}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2500);
    this.showToast('💌 Tarjeta PDF clickeable descargada (sin link visible)');
  }

  downloadQrImage() {
    const targetUrl = document.getElementById('qrEncodedUrlInput')?.value || this.getGeneralShareUrl();
    const hiResQrCanvas = this.createCenteredQrCanvas(targetUrl, 340, 0.055);
    const qrImg = document.querySelector('#shareQrCanvas img');
    if (!hiResQrCanvas && !qrImg) return;

    // Generar una tarjeta PNG de alta resolución (600x760) lista para imprimir con el QR real en el centro
    const outCanvas = document.createElement('canvas');
    outCanvas.width = 600;
    outCanvas.height = 760;
    const ctx = outCanvas.getContext('2d');

    // Fondo crema cálido
    ctx.fillStyle = '#faf6f0';
    ctx.fillRect(0, 0, 600, 760);

    // Marco interior delicado
    ctx.strokeStyle = '#dfd2c3';
    ctx.lineWidth = 4;
    ctx.strokeRect(28, 28, 544, 704);

    // Encabezado
    ctx.fillStyle = '#b56752';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText((this.state.badge || 'INVITACIÓN').toUpperCase(), 300, 95);

    ctx.fillStyle = '#3b302b';
    ctx.font = 'bold 44px Georgia, serif';
    ctx.fillText(this.state.title || 'Mi Evento', 300, 152);

    // Caja blanca para el QR (centrada en X=110, Y=190, 380x380)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(110, 190, 380, 380);
    ctx.strokeStyle = '#e8dfd3';
    ctx.lineWidth = 2;
    ctx.strokeRect(110, 190, 380, 380);

    const drawAndDownload = sourceEl => {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(sourceEl, 130, 210, 340, 340);

      ctx.fillStyle = '#6e5f55';
      ctx.font = '600 18px sans-serif';
      const cap = document.getElementById('qrCardCaption')?.textContent || 'Escaneá con la cámara de tu celular';
      ctx.fillText(cap.slice(0, 52), 300, 625);
      if (cap.length > 52) {
        ctx.fillText(cap.slice(52), 300, 652);
      }

      ctx.fillStyle = '#9a8b7e';
      ctx.font = '15px sans-serif';
      ctx.fillText(this.state.dateDisplay || '', 300, 695);

      const a = document.createElement('a');
      a.href = outCanvas.toDataURL('image/png');
      a.download = `Tarjeta_QR_${this.state.title.replace(/\s+/g, '_')}.png`;
      a.click();
      this.showToast('🖼️ Tarjeta QR en alta resolución (.PNG) descargada');
    };

    if (hiResQrCanvas) {
      drawAndDownload(hiResQrCanvas);
    } else if (qrImg) {
      drawAndDownload(qrImg);
    }
  }

  getCalendarEventDetails() {
    const s = this.state;
    const parsed = this.parseEventDateTime(s.eventDate);
    const startDt = new Date(
      parsed.year,
      parsed.month - 1,
      parsed.day,
      parseInt(parsed.hours, 10) || 21,
      parseInt(parsed.minutes, 10) || 0,
      0
    );
    const endDt = new Date(startDt.getTime() + 5 * 60 * 60 * 1000);

    const fmtCompactLocal = d => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const h = String(d.getHours()).padStart(2, '0');
      const min = String(d.getMinutes()).padStart(2, '0');
      const sec = String(d.getSeconds()).padStart(2, '0');
      return `${y}${m}${day}T${h}${min}${sec}`;
    };

    const fmtIsoLocal = d => {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const h = String(d.getHours()).padStart(2, '0');
      const min = String(d.getMinutes()).padStart(2, '0');
      const sec = String(d.getSeconds()).padStart(2, '0');
      return `${y}-${m}-${day}T${h}:${min}:${sec}`;
    };

    const title = [s.badge, s.title].filter(Boolean).join(' — ') || 'Evento Especial';
    const location = [s.partyName, s.partyAddress].filter(Boolean).join(', ');

    const descParts = [];
    if (s.subtitle) descParts.push(s.subtitle);
    if (s.dateDisplay) descParts.push(`📅 Fecha: ${s.dateDisplay}`);
    if (s.showCeremony && s.ceremonyName) {
      descParts.push(`🕊️ Ceremonia: ${s.ceremonyName} (${s.ceremonyTime || ''}) — ${s.ceremonyAddress || ''}`);
    }
    if (s.partyName) {
      descParts.push(`🥂 Celebración: ${s.partyName} (${s.partyTime || ''}) — ${s.partyAddress || ''}`);
    }
    if (s.dressCodeTitle) {
      descParts.push(`👗 Dress Code: ${s.dressCodeTitle}${s.dressCodeNote ? ' (' + s.dressCodeNote + ')' : ''}`);
    }
    const description = descParts.join('\n\n');

    return {
      title,
      location,
      description,
      startDt,
      endDt,
      startCompact: fmtCompactLocal(startDt),
      endCompact: fmtCompactLocal(endDt),
      startIso: fmtIsoLocal(startDt),
      endIso: fmtIsoLocal(endDt)
    };
  }

  openCalendarModal() {
    const modal = document.getElementById('calendarModal');
    if (!modal) {
      this.openGoogleCalendar();
      return;
    }
    const info = this.getCalendarEventDetails();
    const s = this.state;

    const titleEl = document.getElementById('calModalEventTitle');
    const dateEl = document.getElementById('calModalEventDate');
    const locEl = document.getElementById('calModalEventLocation');

    if (titleEl) titleEl.textContent = info.title;
    if (dateEl) dateEl.textContent = `📅 ${s.dateDisplay || ''}`;
    if (locEl) locEl.textContent = `📍 ${info.location || 'Ubicación del evento'}`;

    modal.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  }

  closeCalendarModal() {
    const modal = document.getElementById('calendarModal');
    if (modal) modal.classList.add('hidden');
  }

  openGoogleCalendar() {
    const info = this.getCalendarEventDetails();
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: info.title,
      dates: `${info.startCompact}/${info.endCompact}`,
      details: info.description,
      location: info.location
    });
    const url = `https://calendar.google.com/calendar/render?${params.toString()}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    this.closeCalendarModal();
    this.showToast('📅 Abriendo Google Calendar...');
  }

  openOutlookWebCalendar() {
    const info = this.getCalendarEventDetails();
    const params = new URLSearchParams({
      path: '/calendar/action/compose',
      rru: 'addevent',
      subject: info.title,
      startdt: info.startIso,
      enddt: info.endIso,
      body: info.description,
      location: info.location
    });
    const url = `https://outlook.live.com/calendar/0/deeplink/compose?${params.toString()}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    this.closeCalendarModal();
    this.showToast('📅 Abriendo Outlook Calendar...');
  }

  downloadCalendarIcs() {
    const s = this.state;
    const info = this.getCalendarEventDetails();
    const icsDescription = info.description.replace(/\r?\n/g, '\\n');

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//InvitaStudio Atelier//ES',
      'BEGIN:VEVENT',
      `SUMMARY:${info.title}`,
      `DTSTART:${info.startCompact}`,
      `DTEND:${info.endCompact}`,
      `LOCATION:${info.location}`,
      `DESCRIPTION:${icsDescription}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Evento_${(s.title || 'Invitacion').replace(/\s+/g, '_')}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    this.closeCalendarModal();
    this.showToast('📅 Archivo .ICS descargado para tu Calendario');
  }

  exportProjectJson() {
    const payload = {
      version: '2.3',
      exportedAt: new Date().toISOString(),
      state: this.state,
      guests: this.guests
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Respaldo_InvitaStudio_${this.state.title.replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.showToast('💾 Respaldo completo guardado en .JSON');
  }

  importProjectJson(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.state) this.state = { ...this.state, ...data.state };
        if (data.guests) this.guests = data.guests.map(g => this.normalizeGuestRecord(g));
        this.saveToStorage(true);
        this.init();
        this.showToast('✅ Evento restaurado con éxito');
      } catch (err) {
        this.showToast('El archivo seleccionado no es válido', 'error');
      }
    };
    reader.readAsText(file);
  }

  copyToClipboard(text, message = 'Copiado al portapapeles') {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => this.showToast(message));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      this.showToast(message);
    }
  }

  showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `px-4 py-3 rounded-2xl text-xs font-semibold shadow-xl border backdrop-blur-md transition-all duration-300 flex items-center gap-2 ${
      type === 'error'
        ? 'bg-[#fceeef]/95 text-[#9e3b49] border-[#f2c7cd]'
        : 'bg-[#fffdf9]/95 text-[#3b302b] border-[#dfd2c3]'
    }`;
    el.innerHTML = `<span class="w-2 h-2 rounded-full ${type === 'error' ? 'bg-[#c95b6b]' : 'bg-[#c87a65]'}"></span><span>${message}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 300);
    }, 3200);
  }
}

const app = new InvitaStudioApp();
window.app = app;
if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', () => app.init());
} else {
  app.init();
}
