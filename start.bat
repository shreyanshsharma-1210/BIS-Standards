@echo off
echo ===================================================
echo Starting BIS AI Standards Engine
echo ===================================================

set ROOT_DIR=%~dp0
cd /d "%ROOT_DIR%"

REM Load local .env if present (never hardcode API keys here)
if exist "%ROOT_DIR%bis_scraper\.env" (
    for /f "usebackq eol=# tokens=1,* delims==" %%A in ("%ROOT_DIR%bis_scraper\.env") do (
        if not "%%A"=="" set "%%A=%%B"
    )
) else if exist "%ROOT_DIR%.env" (
    for /f "usebackq eol=# tokens=1,* delims==" %%A in ("%ROOT_DIR%.env") do (
        if not "%%A"=="" set "%%A=%%B"
    )
)

set PYTHONPATH=%ROOT_DIR%bis_scraper\src
set BIS_DATA_DIR=%ROOT_DIR%
set BIS_STORE_DIR=%ROOT_DIR%vector_store
if "%BIS_RAG_EMBEDDER%"=="" set BIS_RAG_EMBEDDER=st:BAAI/bge-base-en-v1.5

echo Starting Backend API Server (port 8000)...
start "BIS AI Backend" cmd /k "python -m uvicorn bis_api.main:app --host 127.0.0.1 --port 8000"

echo Starting Frontend Web Application (port 3000)...
cd bis_web
start "BIS AI Web UI" cmd /k "npm run dev -- -p 3000"

echo.
echo ===================================================
echo Services are starting:
echo   - Web UI:      http://localhost:3000
echo   - Backend API: http://127.0.0.1:8000
echo   - API Docs:    http://127.0.0.1:8000/docs
echo ===================================================
