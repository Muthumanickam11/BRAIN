"""
Application configuration and environment variable loading.

This module defines a `Settings` object that centralizes runtime configuration
such as environment, API keys, and placeholder database URL. Values are loaded
from environment variables and an optional .env file using python-dotenv.

When you later introduce a real database, extend this settings object with
real connection details and pass it through dependency injection where needed.
"""

from __future__ import annotations

import os
from dataclasses import dataclass
from typing import Optional

from dotenv import load_dotenv


# Load environment variables from a .env file if present
load_dotenv()


@dataclass(frozen=True)
class Settings:
    """Immutable application settings loaded from environment variables.

    Attributes
    ----------
    environment: str
        The current environment (e.g., "development", "production", "test").
    api_prefix: str
        The API prefix for all routes (e.g., "/api").
    openai_api_key: Optional[str]
        Placeholder for an embeddings or LLM provider API key.
    placeholder_database_url: str
        Placeholder URL to be replaced with a real Postgres connection later.
    app_name: str
        Human-friendly application name used in metadata.
    """

    environment: str = os.getenv("ENVIRONMENT", "development")
    api_prefix: str = os.getenv("API_PREFIX", "/api")
    openai_api_key: Optional[str] = os.getenv("OPENAI_API_KEY")
    placeholder_database_url: str = os.getenv(
        "DATABASE_URL",
        "postgresql+psycopg2://user:pass@localhost:5432/knowledge_brain",
    )
    app_name: str = os.getenv("APP_NAME", "Personal Knowledge Brain")


def get_settings() -> Settings:
    """Return cached Settings instance.

    FastAPI dependencies can call this to access settings without recreating
    the object repeatedly.
    """

    # Since the dataclass is frozen and small, module-level singleton is fine
    return Settings()


