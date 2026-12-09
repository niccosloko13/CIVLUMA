$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root
docker compose down
Write-Host 'Serviços CIVLUMA encerrados. Os dados do PostgreSQL foram preservados no volume Docker.' -ForegroundColor Green
