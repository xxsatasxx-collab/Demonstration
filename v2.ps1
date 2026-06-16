# Quick start for one variant (backend + frontend only)
# Usage: .\v1.ps1  ...  .\v5.ps1

$ErrorActionPreference = 'Stop'
$Root = $PSScriptRoot
$Num = $MyInvocation.MyCommand.Name -replace '\D', ''

Write-Host ''
Write-Host "=== Variant $Num ===" -ForegroundColor Cyan

$envExample = Join-Path $Root 'backend\.env.example'
$envFile = Join-Path $Root 'backend\.env'
if (-not (Test-Path $envFile) -and (Test-Path $envExample)) {
    Copy-Item $envExample $envFile
}

if (-not (Test-Path (Join-Path $Root 'node_modules\concurrently'))) {
    npm install
}

node (Join-Path $Root "scripts\apply-variant.js") $Num
Write-Host ''
Write-Host "App: http://localhost:3000" -ForegroundColor Green
Write-Host "API: http://localhost:5000" -ForegroundColor Green
Write-Host ''

Set-Location $Root
npm run app
