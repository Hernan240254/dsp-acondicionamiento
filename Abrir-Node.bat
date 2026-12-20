@echo off
cd /d "%~dp0"
start "DSP ACOND — servidor Node" cmd /k "cd /d %~dp0 && node scripts\servir-node.mjs"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:3849/"
echo.
echo Deja abierta la ventana del servidor Node.
pause
