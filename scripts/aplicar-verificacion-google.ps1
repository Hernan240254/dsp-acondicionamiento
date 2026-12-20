# El equipo ejecuta esto cuando Hernán descargó google*.html de Search Console.
$repo = if (Test-Path "C:\Proyectos\dsp-acondicionamiento") {
  "C:\Proyectos\dsp-acondicionamiento"
} else {
  Split-Path $PSScriptRoot -Parent
}
$downloads = Join-Path $env:USERPROFILE "Downloads"
$files = Get-ChildItem -Path $downloads -Filter "google*.html" -ErrorAction SilentlyContinue |
  Sort-Object LastWriteTime -Descending
if (-not $files) {
  Write-Host "No hay google*.html en Descargas. Pide a Hernán descargar de Search Console."
  exit 1
}
$src = $files[0]
$dest = Join-Path $repo $src.Name
Copy-Item -LiteralPath $src.FullName -Destination $dest -Force
Write-Host "Copiado a $dest"
Set-Location $repo
git add -- $src.Name
git status -sb