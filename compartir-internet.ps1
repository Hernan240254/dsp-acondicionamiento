# Enlace público temporal para que alguien pruebe la app fuera de tu WiFi.
$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$port = 3849

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "Falta Node.js. Usa Abrir-Red.bat (misma WiFi) o COMPARTIR.md (Netlify)."
  exit 1
}

Write-Host "Levantando servidor local en puerto $port ..."
$psi = New-Object System.Diagnostics.ProcessStartInfo
$psi.FileName = "powershell.exe"
$psi.Arguments = "-NoProfile -ExecutionPolicy Bypass -File `"$root\servir.ps1`" -NoBrowser"
$psi.WorkingDirectory = $root
$psi.WindowStyle = [System.Diagnostics.ProcessWindowStyle]::Minimized
[void][System.Diagnostics.Process]::Start($psi)
Start-Sleep -Seconds 2

Write-Host "Creando enlace publico (localtunnel) ..."
Write-Host "Copia la URL https://... y enviala. Cierra esta ventana para cortar el enlace."
Write-Host ""

Push-Location $root
try {
  npx --yes localtunnel --port $port
} finally {
  Pop-Location
}