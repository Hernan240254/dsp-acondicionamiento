@echo off
cd /d "%~dp0"
title DSP — Acondicionamiento
start "DSP ACOND — NO CERRAR esta ventana" cmd /k "cd /d %~dp0 && powershell -NoProfile -ExecutionPolicy Bypass -File servir.ps1"
timeout /t 3 /nobreak >nul
start "" "http://127.0.0.1:3849/"
echo Si el navegador dice "rechazo la conexion":
echo   1) Mira la ventana negra del servidor — debe decir "servidor activo".
echo   2) Si fallo PowerShell, doble clic en Abrir-Node.bat
echo.
pause
