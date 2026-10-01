# PowerShell startup script for BIS AI Standards Engine
$rootDir = $PSScriptRoot

# Load local .env if present (prefer bis_scraper/.env then root .env; never hardcode API keys)
foreach ($envFile in @((Join-Path $rootDir "bis_scraper\.env"), (Join-Path $rootDir ".env"))) {
    if (Test-Path $envFile) {
        Get-Content $envFile | ForEach-Object {
            $line = $_.Trim()
            if ($line -and -not $line.StartsWith("#") -and $line -match '^([^=]+)=(.*)$') {
                $name = $matches[1].Trim()
                $val = $matches[2].Trim()
                if (-not [Environment]::GetEnvironmentVariable($name)) {
                    [Environment]::SetEnvironmentVariable($name, $val, "Process")
                }
            }
        }
    }
}

$env:PYTHONPATH = Join-Path $rootDir "bis_scraper\src"
$env:BIS_DATA_DIR = $rootDir
$env:BIS_STORE_DIR = Join-Path $rootDir "vector_store"
if (-not $env:BIS_RAG_EMBEDDER) {
    $env:BIS_RAG_EMBEDDER = "st:BAAI/bge-base-en-v1.5"
}

Write-Host "Starting Backend API Server (port 8000)..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$rootDir'; python -m uvicorn bis_api.main:app --host 127.0.0.1 --port 8000"

Write-Host "Starting Frontend Web Application (port 3000)..." -ForegroundColor Cyan
$webDir = Join-Path $rootDir "bis_web"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "Set-Location '$webDir'; npm run dev -- -p 3000"

Write-Host "`n===================================================" -ForegroundColor Green
Write-Host "Services are running:" -ForegroundColor Green
Write-Host "  - Web UI:      http://localhost:3000" -ForegroundColor Yellow
Write-Host "  - Backend API: http://127.0.0.1:8000" -ForegroundColor Yellow
Write-Host "  - API Docs:    http://127.0.0.1:8000/docs" -ForegroundColor Yellow
Write-Host "===================================================" -ForegroundColor Green
