@echo off
rem Zeigt die fertig gebaute Calmpass-Website lokal unter http://localhost:4325 (wie in der Sitzung).
rem Baut die Website vorher neu, damit du immer den aktuellen Stand siehst.
rem Zum Beenden das Fenster "Calmpass Website 4325" schliessen.
cd /d "%~dp0"
if not exist node_modules (
  echo Installiere einmalig die Pakete ...
  call npm install
)
echo Baue die Website ...
call npm run build
start "Calmpass Website 4325" cmd /k "npx astro preview --port 4325 --force"
timeout /t 4 /nobreak >nul
start "" "http://localhost:4325/"
