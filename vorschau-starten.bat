@echo off
rem Startet die Calmpass-Website lokal und oeffnet die Vorschau (Handy 375 px + Desktop).
rem Zum Beenden das Fenster "Calmpass Website" schliessen.
cd /d "%~dp0"
if not exist node_modules (
  echo Installiere einmalig die Pakete ...
  call npm install
)
start "Calmpass Website" cmd /k "npm run dev"
timeout /t 5 /nobreak >nul
start "" "%~dp0vorschau.html"
