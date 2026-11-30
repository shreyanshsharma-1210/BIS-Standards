# Installation, Configuration, and Deployment Guide

## 1. Prerequisites

- **Operating System:** Windows 10/11, Linux, or macOS (verified on Windows 11 with PowerShell 5.1 / 7+)
- **Python:** 3.11+ (verified on Python `3.14.4`)
- **Node.js & npm:** Node.js `18+` (verified on Node `v26.0.0`, `npm 11.12.1`)
- **Hardware (Recommended):**
  - CPU: 4-core x86_64 processor (Intel Core i5 / AMD Ryzen 5 or higher)
  - RAM: 8 GB minimum (16 GB recommended when running dense BGE embeddings + CrossEncoder locally)
  - Disk: ~2.5 GB free space for vector store (`vector_store/`), HuggingFace embedding cache (`BAAI/bge-base-en-v1.5`), and frontend build artifacts

## 2. Repository Setup

```powershell
git clone https://github.com/shreyanshsharma-1210/BIS-Standards.git
cd BIS-Standards
```

### Required Local Dataset Artifacts
Ensure the curated corpus files reside in the repository root (`D:\Major`):
- `merged/merged_standards.json` (`1,000` curated standard metadata records)
- `rag/knowledge_base.json` (`1,000` KB records)
- `rag/search_corpus.jsonl` (`1,000` summary entries)
- `rag/chunked_documents.jsonl` (`24,353` active chunks >= 40 chars)
- `vector_store/` (ChromaDB persistence directory holding `24,371` chunk vectors & `1,000` standard vectors)
- `data/qco_verified_database.json` (`44` audited QCO mappings)

*(Note: Large raw scraped datasets and `.env` secrets are excluded from Git via `.gitignore`.)*

## 3. Environment Configuration

Copy `.env.example` to `.env` (never commit `.env` files to Git):

```powershell
Copy-Item .env.example .env
```

Key environment variables:
- `BIS_DATA_DIR`: Path to corpus root (defaults automatically via `default_data_dir()` to repository root when running from `bis_scraper/`).
- `BIS_STORE_DIR`: Path to Chroma vector store (`./vector_store`).
- `BIS_RAG_EMBEDDER`: Embedding backend selector (`st:BAAI/bge-base-en-v1.5` for production dense vectors, or `hash` for offline CI/testing).
- `GROQ_API_KEY` / `OPENAI_API_KEY` / `BIS_RAG_LLM`: **Optional**. Leave unset to run deterministically in citation-verified `extractive` mode.

## 4. Backend Setup & Launch (FastAPI)

```powershell
cd bis_scraper
python -m pip install -r requirements.txt
$env:PYTHONPATH = "$PWD\src"
$env:BIS_DATA_DIR = (Resolve-Path "..").Path
$env:BIS_STORE_DIR = Join-Path $env:BIS_DATA_DIR "vector_store"
$env:BIS_RAG_EMBEDDER = "st:BAAI/bge-base-en-v1.5"
python -m uvicorn bis_api.main:app --host 127.0.0.1 --port 8000
```

Or use the provided convenience launch scripts at the repository root (`.\start.ps1` or `start.bat`), which load `.env` safely without hardcoded credentials.

Verify health check: `http://127.0.0.1:8000/api/v1/health`

## 5. Frontend Setup & Launch (Next.js)

```powershell
cd bis_web
npm install
npm run build
npm run start -- -p 3000
```

For development hot-reloading, run `npm run dev`. Next.js automatically proxies `/api/*` requests to `http://127.0.0.1:8000/api/*` (via `bis_web/next.config.mjs`).

## 6. Verification & Automated Test Commands

```powershell
# Backend test suite (deterministic, no external API calls)
cd bis_scraper
$env:PYTHONPATH = "$PWD\src"
python -m pytest -m "not live_llm"

# Retrieval & 6-way ablation benchmark on live corpus
python -m bis_rag eval --data-dir .. --store-dir ..\vector_store --production --ablation --baseline

# Frontend unit tests, TypeScript check, ESLint, and production build
cd ..\bis_web
npm test
npm run typecheck
npm run lint
npm run build
```
