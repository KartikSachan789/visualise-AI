# diagram.py
# Pydantic models for Universal Diagram Schema v1.0.
# These are the single source of truth for data validation.
# Every AI response is validated against these models before being returned.

from __future__ import annotations

from enum import Enum
from typing import List, Optional

from pydantic import BaseModel, Field, field_validator


# ---------------------------------------------------------------------------
# Enums — allowed literal values defined by the schema
# ---------------------------------------------------------------------------

class DiagramType(str, Enum):
    """The three supported visualization types."""
    mind_map = "mind_map"
    flowchart = "flowchart"
    architecture = "architecture"


class NodeType(str, Enum):
    """Controls how the frontend renders each node."""
    topic = "topic"          # Main subject — large central card
    concept = "concept"      # Important concept — medium card
    note = "note"            # Additional info — sticky note
    process = "process"      # Workflow step — process box
    decision = "decision"    # Decision point — diamond
    actor = "actor"          # Human or system participant
    service = "service"      # System component — architecture card
    database = "database"    # Storage — cylinder


class EdgeType(str, Enum):
    """Visual connection style between nodes."""
    default = "default"
    smoothstep = "smoothstep"
    step = "step"


# ---------------------------------------------------------------------------
# Node sub-models
# ---------------------------------------------------------------------------

class NodeData(BaseModel):
    """
    The content payload inside each node.
    description and content are optional so the AI has flexibility
    for minimal nodes (e.g., flowchart decision boxes).
    """
    title: str = Field(..., min_length=1, description="Primary heading shown on the node.")
    description: str = Field(default="", description="Short explanation of the node.")
    content: List[str] = Field(default_factory=list, description="Bullet points or key notes.")


class Node(BaseModel):
    """
    A single visual block in the diagram.
    parentId creates the hierarchy used by mind maps.
    importance (1–5) lets the frontend scale/highlight nodes.
    """
    id: str = Field(..., min_length=1)
    nodeType: NodeType
    parentId: Optional[str] = None   # None = root node
    importance: int = Field(default=3, ge=1, le=5)
    data: NodeData

    @field_validator("importance", mode="before")
    @classmethod
    def clamp_importance(cls, v: int) -> int:
        # Clamp silently so minor AI drift (e.g. importance=6) doesn't crash validation.
        return max(1, min(5, int(v)))


# ---------------------------------------------------------------------------
# Edge model
# ---------------------------------------------------------------------------

class Edge(BaseModel):
    """
    A directed relationship between two nodes.
    label is optional — useful for flowchart Yes/No branches.
    """
    id: str = Field(..., min_length=1)
    source: str = Field(..., min_length=1)
    target: str = Field(..., min_length=1)
    label: str = Field(default="")
    type: EdgeType = Field(default=EdgeType.default)


# ---------------------------------------------------------------------------
# Root diagram model
# ---------------------------------------------------------------------------

class DiagramSchema(BaseModel):
    """
    Root model — the complete diagram payload returned by POST /analyze.
    Matches Universal Diagram Schema v1.0 exactly.
    """
    id: str = Field(..., min_length=1)
    diagramType: DiagramType
    title: str = Field(..., min_length=1)
    nodes: List[Node] = Field(..., min_length=1)  # A diagram with no nodes is invalid
    edges: List[Edge] = Field(default_factory=list)
