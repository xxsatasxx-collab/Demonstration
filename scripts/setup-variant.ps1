# Setup exam variant for Konferencii.RF
# Usage: .\scripts\setup-variant.ps1 -Variant 3

param(
    [Parameter(Mandatory = $true)]
    [ValidateRange(1, 5)]
    [int]$Variant
)

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$PagesDir = Join-Path $Root 'frontend\src\pages'

$Map = @{
    1 = @{ Folder = '1-register'; File = 'RegisterPage.jsx' }
    2 = @{ Folder = '2-login';    File = 'LoginPage.jsx' }
    3 = @{ Folder = '3-cabinet';  File = 'CabinetPage.jsx' }
    4 = @{ Folder = '4-booking';  File = 'BookingPage.jsx' }
    5 = @{ Folder = '5-admin';    File = 'AdminPage.jsx' }
}

Write-Host ''
Write-Host '=== Konferencii.RF - setup variant ===' -ForegroundColor Cyan
Write-Host "Variant: $Variant" -ForegroundColor Yellow
Write-Host ''

foreach ($num in 1..5) {
    $info = $Map[$num]
    $src = Join-Path $Root "modules\$($info.Folder)"
    $kind = if ($num -eq $Variant) { 'stub.jsx' } else { 'solution.jsx' }
    $from = Join-Path $src $kind
    $to = Join-Path $PagesDir $info.File

    if (-not (Test-Path $from)) {
        throw "File not found: $from"
    }

    Copy-Item $from $to -Force
    $label = if ($num -eq $Variant) { 'STUB (todo)' } else { 'ready' }
    Write-Host "  [$label] $($info.File)"
}

$variantInfo = "Variant=$Variant`nFile=$($Map[$Variant].File)`nBuilt=$(Get-Date -Format 'yyyy-MM-dd HH:mm')"
Set-Content -Path (Join-Path $Root 'VARIANT.txt') -Value $variantInfo -Encoding UTF8

Write-Host ''
Write-Host 'Done. 4 pages are ready, 1 stub needs your work on exam.' -ForegroundColor Green
Write-Host ''
Write-Host 'Run backend:  cd backend  && npm install && npm run dev'
Write-Host 'Run frontend: cd frontend && npm install && npm run dev'
Write-Host ''
