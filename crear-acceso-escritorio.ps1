$ErrorActionPreference = "Stop"
$root = [System.IO.Path]::GetFullPath($PSScriptRoot)
$desktop = [Environment]::GetFolderPath("Desktop")
$lnk = Join-Path $desktop "DSP Acondicionamiento.lnk"
$bat = Join-Path $root "Abrir.bat"

$shell = New-Object -ComObject WScript.Shell
$sc = $shell.CreateShortcut($lnk)
$sc.TargetPath = $bat
$sc.WorkingDirectory = $root
$sc.WindowStyle = 1
$sc.Description = "Laboratorio DSP y acondicionamiento de señales"
$sc.Save()

Write-Host "Acceso creado: $lnk"