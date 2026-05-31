# groq_client.py
# Reusable wrapper around the Groq SDK.
# Groq is a fully free AI API with 14,400 requests/day on the free tier.
# Drop-in replacement for the previous Gemini client.

import logging
import time
from typing import Optional

from groq import Groq, RateLimitError, APITimeoutError, APIError

from app.config import settings

logger = logging.getLogger(__name__)


class GroqClient:
    """
    Thin wrapper around the Groq SDK client.

    Responsibilities:
    - Configure the client once (API key, model name)
    - Expose a single generate() method
    - Handle retries with exponential back-off
    - Surface clean exceptions (no SDK internals leak to callers)
    """

    def __init__(self) -> None:
        # Configure the SDK with the API key from environment
        self._client = Groq(
            api_key=settings.groq_api_key,
            timeout=settings.groq_timeout,
        )
        self._model = settings.groq_model
        self._max_retries = settings.groq_max_retries

    def generate(self, prompt: str, retry_hint: Optional[str] = None) -> str:
        """
        Send a prompt to Groq and return the raw text response.

        Args:
            prompt:      The main prompt string.
            retry_hint:  Extra instruction appended on retry attempts,
                         used by the pipeline to tighten schema compliance.

        Returns:
            Raw text from Groq (may include markdown, prose, etc.)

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
                logger.info("Groq request — attempt %d/%d", attempt, self._max_retries)

                response = self._client.chat.completions.create(
                    model=self._model,
                    messages=[
                        {
                            # System message tells the model to always return pure JSON
                            "role": "system",
                            "content": (
                                "You are a JSON-only AI assistant. "
                                "You must always respond with valid JSON only. "
                                "No explanations, no markdown, no extra text. "
                                "Start your response with { and end with }."
                            ),
                        },
                        {"role": "user", "content": full_prompt},
                    ],
                    temperature=0.3,    # Lower temperature = more consistent, structured output
                    max_tokens=4096,
                )

                text = response.choices[0].message.content or ""

                if not text.strip():
                    raise ValueError("Groq returned an empty response.")

                logger.info("Groq responded successfully on attempt %d.", attempt)
                return text

            except RateLimitError as exc:
                # 429 rate limit — wait longer before retrying
                last_error = exc
                wait = 10 * attempt  # 10s, 20s, 30s
                logger.warning("Groq rate limit hit. Waiting %ds before retry...", wait)
                if attempt < self._max_retries:
                    time.sleep(wait)

            except APITimeoutError as exc:
                last_error = exc
                wait = 2 ** (attempt - 1)
                logger.warning("Groq timeout on attempt %d. Retrying in %ds...", attempt, wait)
                if attempt < self._max_retries:
                    time.sleep(wait)

            except APIError as exc:
                last_error = exc
                wait = 2 ** (attempt - 1)
                logger.warning("Groq API error on attempt %d: %s. Retrying in %ds...", attempt, exc, wait)
                if attempt < self._max_retries:
                    time.sleep(wait)

            except Exception as exc:
                last_error = exc
                logger.warning("Unexpected error on attempt %d: %s", attempt, exc)
                if attempt < self._max_retries:
                    time.sleep(2)

        raise RuntimeError(
            f"Groq failed after {self._max_retries} attempts. "
            f"Last error: {last_error}"
        )


# Module-level singleton — imported by the pipeline
groq_client = GroqClient()
