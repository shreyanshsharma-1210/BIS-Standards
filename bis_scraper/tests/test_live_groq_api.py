import os
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

REPO_ROOT = Path(__file__).resolve().parents[2]
if str(REPO_ROOT / "bis_scraper" / "src") not in sys.path:
    sys.path.insert(0, str(REPO_ROOT / "bis_scraper" / "src"))

from bis_api.config import Settings
from bis_api.main import create_app


@pytest.mark.live_llm
def test_api_with_and_without_groq(monkeypatch):
    """Verify Groq LLM mode (when GROQ_API_KEY is configured) and extractive fallback."""
    from dotenv import dotenv_values

    for env_file in (REPO_ROOT / ".env", REPO_ROOT / "bis_scraper" / ".env"):
        if env_file.exists():
            vals = dotenv_values(env_file)
            for name in ("GROQ_API_KEY", "LLM_MODEL", "LLM_BASE_URL"):
                if vals.get(name):
                    monkeypatch.setenv(name, vals[name])

    # 1. Test with Groq
    settings_with_groq = Settings(
        data_dir=REPO_ROOT,
        store_dir=REPO_ROOT / "vector_store",
        embedder="st:BAAI/bge-base-en-v1.5",
        llm="groq",
    )
    app_groq = create_app(settings_with_groq)
    with TestClient(app_groq) as client:
        health_resp = client.get("/api/v1/health").json()
        assert health_resp.get("status") in {"ok", "degraded"}

        rec_resp = client.post(
            "/api/v1/recommend",
            json={"query": "What Indian Standards are relevant for outdoor LED street lighting?", "top_k": 4},
        )
        assert rec_resp.status_code == 200
        body = rec_resp.json()
        if os.environ.get("GROQ_API_KEY"):
            assert body.get("mode") == "llm", f"Expected live Groq LLM mode, got {body.get('mode')}: {body.get('notes')}"
            assert "groq" in body.get("generator", "").lower()
            assert body.get("report") is not None
        else:
            assert body.get("mode") == "extractive"

    # 2. Test Fallback (No Groq)
    settings_no_llm = Settings(
        data_dir=REPO_ROOT,
        store_dir=REPO_ROOT / "vector_store",
        embedder="st:BAAI/bge-base-en-v1.5",
        llm="extractive",
    )
    app_no_llm = create_app(settings_no_llm)
    with TestClient(app_no_llm) as client:
        rec_fallback = client.post(
            "/api/v1/recommend",
            json={"query": "What Indian Standards are relevant for outdoor LED street lighting?", "top_k": 4},
        )
        assert rec_fallback.status_code == 200
        fallback_body = rec_fallback.json()
        assert fallback_body.get("mode") == "extractive"


if __name__ == "__main__":
    raise SystemExit(pytest.main([__file__, "-m", "live_llm", "-v"]))
