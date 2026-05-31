# config.py
# Centralized settings loaded from environment variables.
# Using pydantic-settings so every missing variable fails loudly at startup,
# not silently at runtime when the first API call is made.

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """
    All configuration is read from the .env file (or real environment variables).
    No hardcoded values anywhere in the codebase.
    """

    # --- Groq ---
    groq_api_key: str                                    # Required — no default
    groq_model: str = "llama-3.3-70b-versatile"         # Best free model on Groq
    groq_timeout: int = 60                               # Seconds before giving up on a call
    groq_max_retries: int = 3                            # Retries on bad JSON or API errors

    # --- API ---
    app_title: str = "AI Knowledge Visualization Engine"
    app_version: str = "1.0.0"
    cors_origins: list[str] = ["*"]                      # Lock this down in production

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
    )


# Singleton — import `settings` everywhere instead of instantiating Settings()
settings = Settings()
