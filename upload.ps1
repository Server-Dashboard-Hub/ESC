# Veroeffentlicht die ESC-Seite: Aenderungen (Code + Bilder-Ordner) committen und zu GitHub pushen.
# GitHub baut die Seite danach selbst (Actions) und stellt sie online.
# Einmalig noetig: Repo -> Settings -> Pages -> Source: "GitHub Actions".
Set-Location -Path $PSScriptRoot
$repo = 'https://github.com/Server-Dashboard-Hub/ESC.git'

if (-not (Test-Path '.git')) {
    Write-Host 'Einmalige Einrichtung: Ordner mit GitHub verbinden ...'
    git init -b main
    git remote add origin $repo
    git fetch origin
    git reset origin/main | Out-Null
}

git add .
git commit -m 'Auto-Update'
git push -u origin main

Write-Host ''
Write-Host 'GitHub baut jetzt die Seite (ca. 1-2 Minuten).'
Write-Host 'Online unter: https://server-dashboard-hub.github.io/ESC/'
Read-Host 'Fertig. Enter zum Schliessen'
