@echo off
cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel% equ 0 (
    powershell -NoProfile -WindowStyle Hidden -Command "Start-Process -FilePath 'node' -ArgumentList 'server.js' -WorkingDirectory '%~dp0' -WindowStyle Hidden"
    timeout /t 1 /nobreak >nul
    start "" "http://localhost:8080"
    exit
) else (
    start "" "%~dp0index.html"
    exit
)
