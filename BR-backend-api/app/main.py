"""
FastAPI application entrypoint wiring routers and middleware.

This module creates the FastAPI app instance, registers routers, and exposes
an `app` object for ASGI servers like Uvicorn to run. It uses configuration
from `app.config` and applies a simple CORS policy for local frontend dev.
"""

from __future__ import annotations

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.routers import chat as chat_router
from app.routers import file_upload as file_upload_router
from app.routers import graph as graph_router
from app.routers import search as search_router
from app.routers import auth as auth_router


settings = get_settings()

app = FastAPI(
    title=f"{settings.app_name} API",
    version="0.1.0",
    description="Backend for the Personal Knowledge Brain (in-memory prototype)",
)


# CORS: Allow localhost for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register routers under the configured API prefix
app.include_router(file_upload_router.router, prefix=settings.api_prefix)
app.include_router(search_router.router, prefix=settings.api_prefix)
app.include_router(chat_router.router, prefix=settings.api_prefix)
app.include_router(graph_router.router, prefix=settings.api_prefix)
app.include_router(auth_router.router, prefix=settings.api_prefix)


@app.get("/")
def healthcheck() -> dict[str, str]:
    """Basic healthcheck endpoint."""

    return {"status": "ok", "app": settings.app_name}


