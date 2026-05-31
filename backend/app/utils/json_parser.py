# json_parser.py
# Safely extracts a JSON object from raw LLM output.
# Gemini often wraps JSON in markdown code fences (```json ... ```)
# or adds explanatory text before/after. This module handles that.

import json
import re
from typing import Any


def extract_json(raw: str) -> dict[str, Any]:
    """
    Parse JSON from LLM output that may contain surrounding text or markdown fences.

    Strategy:
    1. Strip markdown code fences (```json ... ``` or ``` ... ```)
    2. Find the first { ... } block using a regex
    3. Try json.loads on the candidate
    4. Raise ValueError if nothing valid is found

    Raises:
        ValueError: If no valid JSON object could be extracted.
    """
    # Step 1 — strip markdown fences
    # Handles ```json, ```JSON, or plain ```
    fence_pattern = re.compile(r"```(?:json)?\s*(.*?)```", re.DOTALL | re.IGNORECASE)
    fence_match = fence_pattern.search(raw)
    if fence_match:
        candidate = fence_match.group(1).strip()
        try:
            return json.loads(candidate)
        except json.JSONDecodeError:
            pass  # Fall through to the broader search

    # Step 2 — find the outermost JSON object in the raw string
    # This handles cases where the model writes text before/after the JSON block.
    brace_pattern = re.compile(r"\{.*\}", re.DOTALL)
    brace_match = brace_pattern.search(raw)
    if brace_match:
        candidate = brace_match.group(0).strip()
        try:
            return json.loads(candidate)
        except json.JSONDecodeError:
            pass

    raise ValueError(
        f"No valid JSON object found in LLM output. "
        f"Raw output (first 300 chars): {raw[:300]!r}"
    )
