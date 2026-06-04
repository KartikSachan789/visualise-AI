# analyze.py
# POST /analyze route handler.
# Routes are intentionally thin — no business logic lives here.
# All AI work is delegated to the pipeline service.

import logging

from fastapi import APIRouter, HTTPException, status
from fastapi.responses import JSONResponse

from app.schemas.diagram import DiagramSchema
from app.schemas.requests import AnalyzeRequest, ErrorResponse
from app.services import pipeline

logger = logging.getLogger(__name__)

router = APIRouter()


@router.post(
    "/analyze",
    response_model=DiagramSchema,
    summary="Convert user content into a diagram schema",
    description=(
        "Accepts arbitrary text (topic, notes, process, features) "
        "and returns a Universal Diagram Schema v1.0 JSON response."
    ),
)
async def analyze(request: AnalyzeRequest) -> DiagramSchema:
    """
    POST /analyze

    Runs the full AI pipeline:
      1. Classify content
      2. Select diagram type
      3. Generate and validate schema

    Returns a DiagramSchema on success, or a structured error on failure.
    """
    logger.info("POST /analyze — input length: %d chars", len(request.text))

    try:
        schema = pipeline.run(request.text, request.diagram_type)
        return schema

    except RuntimeError as exc:
        # Pipeline exhausted all retries — AI couldn't produce a valid schema
        logger.error("Pipeline RuntimeError: %s", exc)
        error = ErrorResponse(
            error="pipeline_failure",
            message="The AI pipeline could not generate a valid diagram after multiple attempts.",
            detail=str(exc),
        )
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=error.model_dump(),
        )

    except Exception as exc:
        # Unexpected error — log it and return a safe generic response
        logger.exception("Unexpected error in POST /analyze: %s", exc)
        error = ErrorResponse(
            error="internal_error",
            message="An unexpected error occurred.",
            detail=str(exc),
        )
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=error.model_dump(),
        )
