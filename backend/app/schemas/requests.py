# requests.py
# Pydantic models for the API request/response envelope.
# Kept separate from diagram.py so the schema models stay pure.

from typing import Optional
from pydantic import BaseModel, Field


class AnalyzeRequest(BaseModel):
    """
    Body for POST /analyze.
    text must be non-empty — the pipeline cannot classify empty input.
    """
    text: str = Field(..., min_length=1, max_length=20_000, description="User content to analyze.")
    diagram_type: Optional[str] = Field(None, description="Force a specific diagram type: 'mind_map', 'flowchart', or 'architecture'.")


class ErrorResponse(BaseModel):
    """
    Structured error body returned on failure.
    The frontend can always expect this shape on non-200 responses.
    """
    error: str        # Machine-readable error code (e.g. "invalid_schema")
    message: str      # Human-readable summary
    detail: str = ""  # Optional extra context (e.g. validation errors)
