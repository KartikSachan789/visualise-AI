# pipeline.py
# Orchestrates the 3-stage AI pipeline.
# Routes call pipeline.run() — nothing else.

import logging

from pydantic import ValidationError

from app.prompts.classification_prompt import (
    VALID_CATEGORIES,
    build_classification_prompt,
)
from app.prompts.knowledge_extraction_prompt import build_knowledge_extraction_prompt
from app.prompts.schema_generation_prompt import (
    build_retry_hint,
    build_schema_generation_prompt,
)
from app.schemas.diagram import DiagramSchema
from app.services.groq_client import groq_client
from app.utils.json_parser import extract_json

logger = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# Stage 1 — Classification
# ---------------------------------------------------------------------------

def _classify(text: str) -> str:
    """
    Stage 1: Ask Gemini to classify the content.
    """
    prompt = build_classification_prompt(text)
    raw = groq_client.generate(prompt)

    try:
        data = extract_json(raw)
        category = data.get("category", "").strip().lower()
        if category in VALID_CATEGORIES:
            logger.info("Classification result: %s", category)
            return category
        logger.warning("Unexpected category '%s', defaulting to 'theory'.", category)
    except ValueError as exc:
        logger.warning("Classification JSON parse failed: %s. Defaulting to 'theory'.", exc)

    return "theory"


# ---------------------------------------------------------------------------
# Stage 2 — Knowledge Extraction
# ---------------------------------------------------------------------------

def _extract_knowledge(text: str, category: str) -> str:
    """
    Stage 2: Ask Gemini to extract structured knowledge (markdown).
    """
    logger.info("Starting knowledge extraction for category: %s", category)
    prompt = build_knowledge_extraction_prompt(text, category)
    # This step returns raw markdown text, no JSON parsing needed
    raw_knowledge = groq_client.generate(prompt)
    logger.info("Knowledge extraction completed.")
    return raw_knowledge


# ---------------------------------------------------------------------------
# Stage 3 — Schema Generation
# ---------------------------------------------------------------------------

def _generate_schema(extracted_knowledge: str, category: str, forced_diagram_type: str | None = None) -> DiagramSchema:
    """
    Stage 3: Convert extracted knowledge into the Universal Diagram Schema.

    Retries up to groq_max_retries times if the output:
    - Cannot be parsed as JSON
    - Fails Pydantic validation
    """
    from app.config import settings

    prompt = build_schema_generation_prompt(extracted_knowledge, category, forced_diagram_type)
    retry_hint = build_retry_hint()
    last_error: Exception | None = None

    for attempt in range(1, settings.groq_max_retries + 1):
        logger.info("Schema generation attempt %d/%d", attempt, settings.groq_max_retries)

        hint = retry_hint if attempt > 1 else None
        raw = groq_client.generate(prompt, retry_hint=hint)

        try:
            data = extract_json(raw)
        except ValueError as exc:
            last_error = exc
            logger.warning("Attempt %d — JSON extraction failed: %s", attempt, exc)
            continue

        try:
            schema = DiagramSchema.model_validate(data)
            logger.info("Schema validated successfully on attempt %d.", attempt)
            return schema
        except ValidationError as exc:
            last_error = exc
            logger.warning("Attempt %d — Pydantic validation failed: %s", attempt, exc)
            continue

    raise RuntimeError(
        f"Schema generation failed after {settings.groq_max_retries} attempts. "
        f"Last error: {last_error}"
    )


# ---------------------------------------------------------------------------
# Public entry point
# ---------------------------------------------------------------------------

def run(text: str, diagram_type: str | None = None) -> DiagramSchema:
    """
    Run the full 3-stage pipeline on user text.

    Stages:
      1. Classify content type (LLM) — skipped if diagram_type is provided
      2. Extract knowledge concepts (LLM)
      3. Generate + validate schema (LLM + Pydantic)
    """
    logger.info("Pipeline started. Input length: %d chars. diagram_type: %s", len(text), diagram_type)

    # Stage 1 — Classification (or manual mapping)
    if diagram_type:
        category_map = {
            "mind_map": "theory",
            "flowchart": "process",
            "architecture": "project_features"
        }
        category = category_map.get(diagram_type, "theory")
        logger.info("Forced diagram_type mapped to category: %s", category)
    else:
        category = _classify(text)

    # Stage 2 — Knowledge Extraction
    extracted_knowledge = _extract_knowledge(text, category)

    # Stage 3 — Schema generation and validation
    schema = _generate_schema(extracted_knowledge, category, diagram_type)

    logger.info("Pipeline completed. Diagram: %s, Nodes: %d, Edges: %d",
                schema.diagramType, len(schema.nodes), len(schema.edges))
    return schema
