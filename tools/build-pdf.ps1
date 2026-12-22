#requires -Version 5.1
<#
  Régénère assets/documents/portfolio.pdf à partir de tools/portfolio-print.html.

  Utilisation :
    - double-cliquer sur tools\build-pdf.bat (le plus simple), ou
    - clic droit sur ce fichier > Exécuter avec PowerShell, ou
    - dans PowerShell :  powershell -ExecutionPolicy Bypass -File .\tools\build-pdf.ps1

  Le script utilise Chrome ou Edge déjà installé sur l'ordinateur (aucune
  installation supplémentaire). Le PDF produit contient 6 pages A4.
#>

$ErrorActionPreference = 'Stop'

$toolsDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$root     = Split-Path -Parent $toolsDir
$html     = Join-Path $toolsDir 'portfolio-print.html'
$pdfOut   = Join-Path $root 'assets\documents\portfolio.pdf'

if (-not (Test-Path -LiteralPath $html)) {
  throw "Page introuvable : $html"
}

$candidates = @(
  (Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'),
  (Join-Path ${env:ProgramFiles(x86)} 'Google\Chrome\Application\chrome.exe'),
  (Join-Path $env:LOCALAPPDATA 'Google\Chrome\Application\chrome.exe'),
  (Join-Path $env:ProgramFiles 'Microsoft\Edge\Application\msedge.exe'),
  (Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'),
  (Join-Path $env:LOCALAPPDATA 'Microsoft\Edge\Application\msedge.exe')
)
$browser = $candidates | Where-Object { $_ -and (Test-Path -LiteralPath $_) } | Select-Object -First 1

if (-not $browser) {
  throw "Chrome ou Edge n'a pas été trouvé sur cet ordinateur. Installez Chrome (https://www.google.com/chrome/) puis relancez ce script."
}

$outDir = Split-Path -Parent $pdfOut
if (-not (Test-Path -LiteralPath $outDir)) {
  New-Item -ItemType Directory -Path $outDir | Out-Null
}

$startedAt   = Get-Date
$url         = ([System.Uri]$html).AbsoluteUri
$profileDir  = Join-Path ([System.IO.Path]::GetTempPath()) ('portfolio-pdf-' + [guid]::NewGuid().ToString('N'))
$backup      = "$pdfOut.bak"

# On met l'ancien PDF de côté le temps de la génération : s'il est ouvert
# dans un lecteur PDF, la suppression échoue et on prévient l'utilisateur.
if (Test-Path -LiteralPath $pdfOut) {
  try {
    Copy-Item -LiteralPath $pdfOut -Destination $backup -Force
    Remove-Item -LiteralPath $pdfOut -Force
  } catch {
    throw "Impossible de remplacer portfolio.pdf : il est probablement ouvert dans un lecteur PDF. Fermez-le puis relancez ce script."
  }
}

Write-Host "Navigateur : $browser"
Write-Host "Source     : $html"
Write-Host "PDF        : $pdfOut"

$arguments = @(
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-extensions',
  "--user-data-dir=`"$profileDir`"",
  '--allow-file-access-from-files',
  '--no-pdf-header-footer',
  "--print-to-pdf=`"$pdfOut`"",
  "`"$url`""
)

$process = Start-Process -FilePath $browser -ArgumentList $arguments -PassThru -WindowStyle Hidden

# Chrome peut rendre la main avant d'avoir fini d'écrire le PDF : on attend
# que le fichier soit présent, non vide et stable pendant une seconde.
$deadline = $startedAt.AddSeconds(90)
$file     = Get-Item -LiteralPath $pdfOut -ErrorAction SilentlyContinue
while ((Get-Date) -lt $deadline) {
  if ($file -and $file.Length -gt 20000) {
    $sizeBefore = $file.Length
    Start-Sleep -Milliseconds 1200
    $file = Get-Item -LiteralPath $pdfOut -ErrorAction SilentlyContinue
    if ($file -and $file.Length -eq $sizeBefore) { break }
    continue
  }
  Start-Sleep -Milliseconds 400
  $file = Get-Item -LiteralPath $pdfOut -ErrorAction SilentlyContinue
}

if ($process -and -not $process.HasExited) {
  # Laisse un court instant au navigateur pour terminer proprement.
  if (-not $process.WaitForExit(15000)) {
    try { $process.Kill() } catch { }
  }
}

# Nettoyage du profil temporaire utilisé par Chrome.
Start-Sleep -Milliseconds 600
try { Remove-Item -LiteralPath $profileDir -Recurse -Force -ErrorAction SilentlyContinue } catch { }

if (-not (Test-Path -LiteralPath $pdfOut)) {
  if (Test-Path -LiteralPath $backup) { Move-Item -LiteralPath $backup -Destination $pdfOut -Force }
  throw "Le PDF n'a pas pu être créé. Vérifiez que Chrome (ou Edge) est bien installé, puis relancez ce script."
}

$result = Get-Item -LiteralPath $pdfOut
$head   = [System.IO.File]::ReadAllBytes($result.FullName)[0..4]
$magic  = [System.Text.Encoding]::ASCII.GetString($head)
if ($magic -notlike '%PDF-*') {
  Remove-Item -LiteralPath $pdfOut -Force -ErrorAction SilentlyContinue
  if (Test-Path -LiteralPath $backup) { Move-Item -LiteralPath $backup -Destination $pdfOut -Force }
  throw "Le fichier produit n'est pas un PDF valide. L'ancien portfolio.pdf a été conservé."
}

if (Test-Path -LiteralPath $backup) { Remove-Item -LiteralPath $backup -Force -ErrorAction SilentlyContinue }

Write-Host ""
Write-Host ("Termine : {0} ({1:N0} octets, {2:dd/MM/yyyy HH:mm})" -f $result.FullName, $result.Length, $result.LastWriteTime)
