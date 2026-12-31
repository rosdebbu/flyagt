# Batch-compile all Agartala Sculta landmark scripts to GLB + 4-view studio PNGs.
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$inDir = Join-Path $root "assets\sculta"
$outDir = Join-Path $root "data\models"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

Get-ChildItem $inDir -Filter *.sculta | ForEach-Object {
  $name = $_.BaseName
  $glb = Join-Path $outDir "$name.glb"
  $png = Join-Path $inDir "${name}_quad.png"
  Write-Host "Building $name ..." -ForegroundColor Cyan
  sculta eval --strict --scene --out $glb --render $png --view quad --size 1024 $_.FullName
  if ($LASTEXITCODE -ne 0) { throw "Sculta build failed for $name" }
}
Write-Host "All Sculta landmarks built cleanly." -ForegroundColor Green
