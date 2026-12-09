$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
Set-Location $Root

function New-UrlSafeSecret([int]$Bytes = 32) {
    $buffer = New-Object byte[] $Bytes
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    try { $rng.GetBytes($buffer) } finally { $rng.Dispose() }
    return [Convert]::ToBase64String($buffer).TrimEnd('=').Replace('+','-').Replace('/','_')
}

if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    throw 'Docker não encontrado. Instale o Docker Desktop e abra-o antes de executar este script.'
}
if (-not (Get-Command node -ErrorAction SilentlyContinue) -or -not (Get-Command npm -ErrorAction SilentlyContinue)) {
    throw 'Node.js 20+ e npm são necessários para executar o painel web.'
}

docker compose version | Out-Null
if (-not (Test-Path '.env')) {
    Write-Host 'Configuração inicial da CIVLUMA' -ForegroundColor Cyan
    $adminEmail = Read-Host 'E-mail do administrador'
    if ([string]::IsNullOrWhiteSpace($adminEmail)) { throw 'O e-mail do administrador é obrigatório.' }
    $adminPassword = New-UrlSafeSecret 24
    $postgresPassword = New-UrlSafeSecret 32
    $appDbPassword = New-UrlSafeSecret 32
    $jwtSecret = New-UrlSafeSecret 48
    $envText = @"
APP_ENV=development
API_PORT=8000
WEB_PORT=3000
DATABASE_URL=postgresql+psycopg://civluma_app:$appDbPassword@localhost:5432/municipal_intel
CORS_ORIGINS=http://localhost:3000
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
POSTGRES_DB=municipal_intel
POSTGRES_USER=municipal
POSTGRES_PASSWORD=$postgresPassword
APP_DB_USER=civluma_app
APP_DB_PASSWORD=$appDbPassword
BOOTSTRAP_ORG_NAME=CIVLUMA
BOOTSTRAP_ADMIN_EMAIL=$adminEmail
BOOTSTRAP_ADMIN_PASSWORD=$adminPassword
JWT_SECRET=$jwtSecret
JWT_EXPIRE_MINUTES=480
"@
    [System.IO.File]::WriteAllText((Join-Path $Root '.env'), $envText, [System.Text.UTF8Encoding]::new($false))
    Write-Host ''
    Write-Host 'Administrador inicial criado. Guarde estas credenciais em local seguro:' -ForegroundColor Yellow
    Write-Host "E-mail: $adminEmail"
    Write-Host "Senha:  $adminPassword"
    Write-Host 'As credenciais do banco também estão no .env local. Não envie esse arquivo ao GitHub.'
}

Write-Host 'Iniciando banco, provisionamento do usuário de aplicação e API...' -ForegroundColor Cyan
docker compose up --build -d db api
Write-Host 'Aguardando API...' -ForegroundColor Cyan
$ready = $false
for ($i = 0; $i -lt 30; $i++) {
    try {
        $health = Invoke-RestMethod -Uri 'http://localhost:8000/health' -TimeoutSec 2
        if ($health.status -eq 'ok') { $ready = $true; break }
    } catch { Start-Sleep -Seconds 2 }
}
if (-not $ready) { throw 'A API não ficou pronta. Consulte: docker compose logs api db db-setup' }

Set-Location (Join-Path $Root 'apps/web')
if (-not (Test-Path 'node_modules')) {
    Write-Host 'Instalando dependências do painel web...' -ForegroundColor Cyan
    npm install
}
Write-Host 'CIVLUMA pronta em http://localhost:3000' -ForegroundColor Green
Write-Host 'API: http://localhost:8000/docs'
Start-Process 'http://localhost:3000'
npm run dev
