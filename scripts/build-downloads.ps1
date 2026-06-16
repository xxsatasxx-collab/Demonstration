# Build 5 full working variant zips (unique theme each)
# Usage: .\scripts\build-downloads.ps1

$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Downloads = Join-Path $Root 'downloads'
$TempBase = Join-Path $Root '.build-temp'
$ThemesDir = Join-Path $Root 'themes'
$BaseFe = Join-Path $Root 'frontend'
$Mods = Join-Path $Root 'modules'

$Folders = @{1='1-register';2='2-login';3='3-cabinet';4='4-booking';5='5-admin'}
$Files   = @{1='RegisterPage.jsx';2='LoginPage.jsx';3='CabinetPage.jsx';4='BookingPage.jsx';5='AdminPage.jsx'}

$Meta = @{
    1 = @{ Theme = 'Ruby Official' }
    2 = @{ Theme = 'Ocean Corporate' }
    3 = @{ Theme = 'Playful Simple' }
    4 = @{ Theme = 'Midnight Gradient' }
    5 = @{ Theme = 'Sunset Kanban' }
}

Write-Host ''
Write-Host '=== Building 5 full working variants ===' -ForegroundColor Cyan

if (Test-Path $TempBase) { Remove-Item $TempBase -Recurse -Force }
if (-not (Test-Path $Downloads)) { New-Item -ItemType Directory -Path $Downloads -Force | Out-Null }
else {
    Get-ChildItem $Downloads -Filter 'variant-*.zip' | Remove-Item -Force
}

function Copy-Backend($dest) {
    $beSrc = Join-Path $Root 'backend'
    $beDst = Join-Path $dest 'backend'
    New-Item -ItemType Directory -Path $beDst -Force | Out-Null
    Get-ChildItem $beSrc -Force | ForEach-Object {
        if ($_.Name -in @('node_modules', '.env')) { return }
        $t = Join-Path $beDst $_.Name
        if ($_.PSIsContainer) { Copy-Item $_.FullName $t -Recurse -Force }
        else { Copy-Item $_.FullName $t -Force }
    }
    Copy-Item (Join-Path $Root 'scripts\templates\env.example') (Join-Path $beDst '.env.example') -Force
}

function Copy-FullFrontend($destFe) {
    New-Item -ItemType Directory -Path $destFe -Force | Out-Null
    foreach ($f in @('package.json', 'vite.config.js', 'index.html')) {
        Copy-Item (Join-Path $BaseFe $f) $destFe -Force
    }
    if (Test-Path (Join-Path $BaseFe 'images')) {
        Copy-Item (Join-Path $BaseFe 'images') (Join-Path $destFe 'images') -Recurse -Force
    }
    $srcFrom = Join-Path $BaseFe 'src'
    $srcTo = Join-Path $destFe 'src'
    Copy-Item $srcFrom $srcTo -Recurse -Force
    if (Test-Path (Join-Path $srcTo 'pages')) {
        Get-ChildItem (Join-Path $srcTo 'pages') -Filter '*.jsx' | Remove-Item -Force
    }
}

foreach ($v in 1..5) {
    $info = $Meta[$v]
    Write-Host "Variant $v - $($info.Theme)..." -ForegroundColor Yellow

    $variantDir = Join-Path $TempBase "konferencii-variant-$v"
    New-Item -ItemType Directory -Path $variantDir -Force | Out-Null

    Copy-Backend $variantDir
    $feDst = Join-Path $variantDir 'frontend'
    Copy-FullFrontend $feDst

    $varDir = Join-Path $Root "variants\v$v"
    $pagesDir = Join-Path $feDst 'src\pages'
    $compDir = Join-Path $feDst 'src\components'

    Copy-Item (Join-Path $varDir 'MainPage.jsx') (Join-Path $pagesDir 'MainPage.jsx') -Force
    Copy-Item (Join-Path $varDir 'HomeSlider.jsx') (Join-Path $compDir 'HomeSlider.jsx') -Force
    Copy-Item (Join-Path $Root 'variants\_shared\Slider.jsx') (Join-Path $compDir 'Slider.jsx') -Force
    Copy-Item (Join-Path $varDir 'AdminPage.jsx') (Join-Path $pagesDir 'AdminPage.jsx') -Force
    foreach ($num in 1..4) {
        Copy-Item (Join-Path $Mods "$($Folders[$num])\solution.jsx") (Join-Path $pagesDir $Files[$num]) -Force
    }

    $themePath = Join-Path $feDst 'src\styles\theme.css'
    $themeContent = Get-Content (Join-Path $ThemesDir "variant-$v.css") -Raw -Encoding UTF8
    foreach ($extra in @('landing.css', 'admin.css')) {
        $extraPath = Join-Path $varDir $extra
        if (Test-Path $extraPath) {
            $themeContent += "`r`n`r`n" + (Get-Content $extraPath -Raw -Encoding UTF8)
        }
    }
    Set-Content -Path $themePath -Value $themeContent -Encoding UTF8 -NoNewline

    $templates = Join-Path $Root 'scripts\templates'
    Copy-Item (Join-Path $templates 'variant-package.json') (Join-Path $variantDir 'package.json') -Force
    Copy-Item (Join-Path $templates 'FIGMA-MODUL-4.txt') (Join-Path $variantDir 'FIGMA-MODUL-4.txt') -Force

    $readme = Get-Content (Join-Path $templates 'README.md') -Raw -Encoding UTF8
    $readme = $readme -replace '\{\{VARIANT\}\}', $v -replace '\{\{THEME\}\}', $info.Theme
    Set-Content -Path (Join-Path $variantDir 'README.md') -Value $readme -Encoding UTF8

    $zipPath = Join-Path $Downloads "variant-$v.zip"
    if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
    Compress-Archive -Path $variantDir -DestinationPath $zipPath -CompressionLevel Optimal

    $sizeMb = [math]::Round((Get-Item $zipPath).Length / 1MB, 2)
    Write-Host "  OK variant-$v.zip - $sizeMb MB" -ForegroundColor Green
}

# --- Variant 6: demka (standalone, not mixed with 1-5) ---
$DemkaSrc = Join-Path $Root 'demka'
if (Test-Path $DemkaSrc) {
    Write-Host ''
    Write-Host 'Variant 6 - Banquet Demka (standalone)...' -ForegroundColor Yellow

    $variantDir = Join-Path $TempBase 'demka'
    New-Item -ItemType Directory -Path $variantDir -Force | Out-Null

    foreach ($dir in @('backend', 'frontend')) {
        $from = Join-Path $DemkaSrc $dir
        $to = Join-Path $variantDir $dir
        if (-not (Test-Path $from)) { continue }
        robocopy $from $to /E /XD node_modules dist /NFL /NDL /NJH /NJS /nc /ns /np | Out-Null
    }

    $templates = Join-Path $Root 'scripts\templates'
    Copy-Item (Join-Path $templates 'demka-package.json') (Join-Path $variantDir 'package.json') -Force
    Copy-Item (Join-Path $templates 'demka-env.example') (Join-Path $variantDir 'backend\.env.example') -Force
    Copy-Item (Join-Path $templates 'README-demka.md') (Join-Path $variantDir 'README.md') -Force

    $zipPath = Join-Path $Downloads 'variant-6.zip'
    if (Test-Path $zipPath) { Remove-Item $zipPath -Force }
    Compress-Archive -Path $variantDir -DestinationPath $zipPath -CompressionLevel Optimal

    $sizeMb = [math]::Round((Get-Item $zipPath).Length / 1MB, 2)
    Write-Host "  OK variant-6.zip - $sizeMb MB (demka)" -ForegroundColor Green
} else {
    Write-Host ''
    Write-Host 'Skip variant 6: demka/ folder not found' -ForegroundColor DarkYellow
}

Remove-Item $TempBase -Recurse -Force

# Restore exam-main (variant 1 layout + solutions)
$pagesDir = Join-Path $Root 'frontend\src\pages'
$compDir = Join-Path $Root 'frontend\src\components'
Copy-Item (Join-Path $Root 'variants\v1\MainPage.jsx') (Join-Path $pagesDir 'MainPage.jsx') -Force
Copy-Item (Join-Path $Root 'variants\v1\HomeSlider.jsx') (Join-Path $compDir 'HomeSlider.jsx') -Force
Copy-Item (Join-Path $Root 'variants\_shared\Slider.jsx') (Join-Path $compDir 'Slider.jsx') -Force
Copy-Item (Join-Path $Root 'variants\v1\AdminPage.jsx') (Join-Path $pagesDir 'AdminPage.jsx') -Force
foreach ($num in 1..4) {
    Copy-Item (Join-Path $Mods "$($Folders[$num])\solution.jsx") (Join-Path $pagesDir $Files[$num]) -Force
}
$themePath = Join-Path $Root 'frontend\src\styles\theme.css'
$themeContent = Get-Content (Join-Path $ThemesDir 'variant-1.css') -Raw -Encoding UTF8
$themeContent += "`r`n`r`n" + (Get-Content (Join-Path $Root 'variants\v1\landing.css') -Raw -Encoding UTF8)
$themeContent += "`r`n`r`n" + (Get-Content (Join-Path $Root 'variants\v1\admin.css') -Raw -Encoding UTF8)
Set-Content -Path $themePath -Value $themeContent -Encoding UTF8 -NoNewline

Write-Host ''
Write-Host 'Done! Variants 1-5 + demka (6). DB password: 12345' -ForegroundColor Green
Write-Host ''
