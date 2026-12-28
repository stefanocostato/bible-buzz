# Genera i PDF delle domande (copia del conduttore, con risposte): Bible Buzz in "PDF GIOCO", Lo So Io! in "PDF LO SO IO".
# Si lancia con doppio clic su "GENERA PDF.bat". Serve Microsoft Edge o Google Chrome.
# Rigenerare i PDF dopo aver cambiato dati/domande.js o dati/domande-cultura.js.

$ErrorActionPreference = "Stop"
$root = $PSScriptRoot
$cartella = Join-Path $root "PDF GIOCO"

$browser = @(
  "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
  "C:\Program Files\Microsoft\Edge\Application\msedge.exe",
  "C:\Program Files\Google\Chrome\Application\chrome.exe",
  "C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $browser) { Write-Host "Non trovo Edge ne Chrome." -ForegroundColor Red; exit 1 }

$ud = Join-Path $env:TEMP "bb-edge-pdf"
$stampa = ([System.Uri](Join-Path $root "pdf\stampa.html")).AbsoluteUri

function Nuovo-Profilo { Join-Path $env:TEMP ("bb-edge-" + [guid]::NewGuid().ToString("N")) }

function Fai-Pdf($url, $file) {
  # Riprova fino a 3 volte e controlla che il file esista davvero.
  for ($i = 1; $i -le 3; $i++) {
    if (Test-Path $file) { Remove-Item $file -Force }
    $p = Nuovo-Profilo
    Start-Process -Wait -NoNewWindow $browser -ArgumentList "--headless=new","--disable-gpu","--user-data-dir=`"$p`"","--no-pdf-header-footer","--print-to-pdf=`"$file`"","`"$url`"" 2>$null | Out-Null
    $t = 0
    while (-not (Test-Path $file) -and $t -lt 20) { Start-Sleep -Milliseconds 500; $t++ }
    Remove-Item $p -Recurse -Force -ErrorAction SilentlyContinue
    if ((Test-Path $file) -and ((Get-Item $file).Length -gt 1000)) { return $true }
  }
  return $false
}
function Pagina-Vuota($url) {
  $p = Nuovo-Profilo
  $o = Join-Path $env:TEMP ("bb-dom-" + [guid]::NewGuid().ToString("N") + ".txt")
  Start-Process -Wait -NoNewWindow $browser -ArgumentList "--headless=new","--disable-gpu","--user-data-dir=`"$p`"","--dump-dom","`"$url`"" -RedirectStandardOutput $o -RedirectStandardError "$o.err"
  $vuota = (Test-Path $o) -and ((Get-Content $o -Raw -Encoding UTF8) -match 'data-vuoto="1"')
  Remove-Item $p, $o, "$o.err" -Recurse -Force -ErrorAction SilentlyContinue
  return $vuota
}

# cartella  | sezione  | prefisso del nome file
$giochi = @(
  @("1 Chi sono",     "chiSono",      ""),
  @("2 Ruota",        "ruota",        ""),
  @("3 Scala",        "scala",        ""),
  @("4 Al contrario", "contrario",    ""),
  @("5 Lampo",        "lampo",        ""),
  @("6 Finali",       "finale",       "Filo d'Oro - "),
  @("6 Finali",       "tuttoONiente", "Tutto o Niente - "),
  @("7 Indovina il versetto", "versetti", ""),
  @("8 Chi l'ha detto", "chiLhaDetto", ""),
  @("9 Due parole",   "dueParole",    ""),
  @("10 Mimo a catena", "mimi",       ""),
  @("11 Vero o Falso", "veroFalso",   ""),
  @("12 Metti in ordine", "ordine",   ""),
  @("13 Dove siamo",  "doveSiamo",    ""),
  @("14 L'intruso",   "intruso",      ""),
  @("15 Il legame",   "legame",       ""),
  @("16 Trova l'errore", "errore",    ""),
  @("17 Non dirla",   "nonDirla",     "")
)
$serate = @(@("1","Serata 1"), @("2","Serata 2"), @("R","Riserva"))

New-Item -ItemType Directory -Force $cartella | Out-Null
$fatti = 0
$errori = 0

# Regolamento
$reg = ([System.Uri](Join-Path $root "regolamento.html")).AbsoluteUri
if (Fai-Pdf $reg (Join-Path $cartella "00 Regolamento.pdf")) { Write-Host "00 Regolamento.pdf"; $fatti++ } else { Write-Host "ERRORE: 00 Regolamento.pdf" -ForegroundColor Red; $errori++ }

foreach ($g in $giochi) {
  $dir = Join-Path $cartella $g[0]
  New-Item -ItemType Directory -Force $dir | Out-Null
  foreach ($s in $serate) {
    $url = "$stampa" + "?g=" + $g[1] + "&s=" + $s[0]
    $nome = $g[2] + $s[1] + ".pdf"
    $file = Join-Path $dir $nome
    if (Fai-Pdf $url $file) {
      # Serata senza domande: la pagina "Nessuna domanda" fa un PDF piccolissimo (~11 KB). Lo cancello.
      if ((Get-Item $file).Length -lt 20000) { Remove-Item $file -Force; continue }
      Write-Host ($g[0] + "\" + $nome); $fatti++
    }
    else { Write-Host ("ERRORE: " + $g[0] + "\" + $nome) -ForegroundColor Red; $errori++ }
  }
}
# LO SO IO! (cultura generale): un PDF per gioco, senza serate
$cartellaC = Join-Path $root "PDF LO SO IO"
New-Item -ItemType Directory -Force $cartellaC | Out-Null
$regC = ([System.Uri](Join-Path $root "regolamento-cultura.html")).AbsoluteUri
if (Fai-Pdf $regC (Join-Path $cartellaC "00 Regolamento.pdf")) { Write-Host "Lo So Io: 00 Regolamento.pdf"; $fatti++ } else { Write-Host "ERRORE: Lo So Io, Regolamento" -ForegroundColor Red; $errori++ }
$n = 0
foreach ($g in $giochi) {
  $n++
  $nome = $g[0]
  if ($g[1] -eq "versetti") { $nome = "7 A, B, C o D" }
  if ($g[2]) { $nome = $nome + " - " + $g[2].Replace(" - ", "") }
  if (Fai-Pdf ("$stampa" + "?ed=cultura&g=" + $g[1] + "&s=R") (Join-Path $cartellaC ($nome + ".pdf"))) { Write-Host "Lo So Io: $nome.pdf"; $fatti++ }
  else { Write-Host "ERRORE: Lo So Io, $nome" -ForegroundColor Red; $errori++ }
}
Write-Host ""
Write-Host "Fatto: $fatti PDF in '$cartella' e '$cartellaC'. Errori: $errori." -ForegroundColor Green
