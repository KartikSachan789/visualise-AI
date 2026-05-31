# gemini_client.py
# Reusable wrapper around the Google Gen AI SDK (google-genai).
# Centralizes model config, timeout, and retry logic so
# the pipeline never calls the SDK directly.

import logging
import time
from typing import Optional

from google import genai
from google.genai import types

from app.config import settings

logger = logging.getLogger(__name__)


class GeminiClient:
    """
    Thin wrapper around google.genai.Client.

    Responsibilities:
    - Configure the SDK once (API key, model name)
    - Expose a single generate() method
    - Handle retries with exponential back-off
    - Surface clean exceptions (no SDK internals leak to callers)
    """

    def __init__(self) -> None:
        # Configure the SDK with the API key from environment
        self._client = genai.Client(api_key=settings.gemini_api_key)
        self._model = settings.gemini_model
        self._max_retries = settings.gemini_max_retries
        self._timeout = settings.gemini_timeout

    def generate(self, prompt: str, retry_hint: Optional[str] = None) -> str:
        """
        Send a prompt to Gemini and return the raw text response.

        Args:
            prompt:      The main prompt string.
            retry_hint:  Extra instruction appended on retry attempts,
                         used by the pipeline to tighten schema compliance.

        Returns:
            Raw text from Gemini (may include markdown, prose, etc.)

        Raises:
            RuntimeError: If all retries are exhausted.
        """
        full_prompt = prompt
        last_error: Optional[Exception] = None

        for attempt in range(1, self._max_retries + 1):
            if attempt > 1 and retry_hint:
                # Append the stricter hint on retry so the model knows it got it wrong
                full_prompt = f"{prompt}\n\n[RETRY INSTRUCTION — ATTEMPT {attempt}]: {retry_hint}"

            try:
                logger.info("Gemini request — attempt %d/%d", attempt, self._max_retries)

                response = self._client.models.generate_content(
                    model=self._model,
                    contents=full_prompt,
                    config=types.GenerateContentConfig(
                        http_options=types.HttpOptions(timeout=self._timeout * 1000),  # milliseconds
                    ),
                )

                # Gemini may return an empty response if the prompt triggered a safety filter
                if not response.text:
                    raise ValueError("Gemini returned an empty response (possible safety filter).")

                logger.info("Gemini responded successfully on attempt %d.", attempt)
                return response.text

            except Exception as exc:
                last_error = exc
                wait = 2 ** (attempt - 1)  # 1s, 2s, 4s back-off
                logger.warning(
                    "Gemini attempt %d failed: %s. Retrying in %ds...",
                    attempt, exc, wait
                )
                if attempt < self._max_retries:
                    time.sleep(wait)

        raise RuntimeError(
            f"Gemini failed after {self._max_retries} attempts. "
            f"Last error: {last_error}"
        )


# Module-level singleton — imported by the pipeline
gemini_client = GeminiClient()
