# schema_generation_prompt.py
# Builds the Stage 3 prompt that converts extracted knowledge into the Universal Diagram Schema.

FEW_SHOT_EXAMPLE = """{
  "id": "diagram_001",
  "diagramType": "mind_map",
  "title": "Machine Learning",
  "nodes": [
    {
      "id": "node_1",
      "nodeType": "topic",
      "parentId": null,
      "importance": 5,
      "data": {
        "title": "Machine Learning",
        "description": "A subset of AI where systems learn from data.",
        "content": []
      }
    },
    {
      "id": "node_2",
      "nodeType": "concept",
      "parentId": "node_1",
      "importance": 4,
      "data": {
        "title": "Supervised Learning",
        "description": "Training with labeled examples.",
        "content": ["Classification", "Regression", "Uses labeled datasets"]
      }
    }
  ],
  "edges": [
    {
      "id": "edge_1",
      "source": "node_1",
      "target": "node_2",
      "label": "",
      "type": "default"
    }
  ]
}"""


from typing import Optional


def build_schema_generation_prompt(
    extracted_knowledge: str,
    category: str,
    forced_diagram_type: Optional[str] = None,
) -> str:
    """
    Build the schema generation prompt for Stage 3.
    """
    if forced_diagram_type:
        selection_instruction = f"""VISUALIZATION SELECTION

The user has explicitly selected: {forced_diagram_type}.
Set diagramType to exactly "{forced_diagram_type}".
Structure the nodes and edges to match this type of diagram."""
    else:
        selection_instruction = """VISUALIZATION SELECTION

theory
→ mind_map

study_notes
→ mind_map

process
→ flowchart

project_features
→ architecture

Set diagramType accordingly."""

    return f"""You are a Knowledge Visualization Engine.

Your task is to convert structured knowledge into the Universal Diagram Schema.

You are NOT a summarizer.

You are NOT a note generator.

You are a knowledge mapper.

---

INPUT

CONTENT TYPE:
{category}

EXTRACTED KNOWLEDGE:
{extracted_knowledge}

---

{selection_instruction}

---

PRIMARY OBJECTIVE

Create a complete knowledge map.

The goal is:

* understanding
* revision
* exploration
* concept discovery

Do NOT optimize for brevity.

Do NOT optimize for compact diagrams.

Represent all meaningful knowledge present in the input.

---

KNOWLEDGE EXPANSION RULE

Do not stop at major concepts.

For every concept:

1. Create a node.
2. Check whether it contains sub-concepts.
3. Check whether it contains examples.
4. Check whether it contains applications.
5. Check whether it contains principles.
6. Check whether it contains details.

If such information exists:

Create child nodes.

Repeat recursively.

Stop only when no meaningful educational concepts remain.

---

HIERARCHY RULES

Bad:

Machine Learning
├── Supervised Learning
├── Unsupervised Learning
└── Reinforcement Learning

Good:

Machine Learning
├── Supervised Learning
│   ├── Linear Regression
│   ├── Logistic Regression
│   └── Decision Trees
│
├── Unsupervised Learning
│   ├── Clustering
│   └── Dimensionality Reduction
│
└── Reinforcement Learning
├── Agent
├── Environment
├── Reward
└── Policy

Always prefer the Good example.

---

NODE CREATION RULES

Allowed node types:

* topic
* concept
* note
* process
* decision
* actor
* service
* database

Node selection:

Main Topic
→ topic

Major Concepts
→ concept

Sub Concepts
→ concept

Examples
→ note

Applications
→ note

Historical Context
→ note

Additional Details
→ note

---

NODE CONTENT RULES

Every node must contain:

data.title
data.description
data.content

Never create empty nodes when information exists.

Bad:

{{
"title": "Rate Law"
}}

Good:

{{
"title": "Rate Law",
"description": "Defines how reaction rate depends on reactant concentration.",
"content": [
"Reaction order",
"Rate constant",
"Concentration dependence"
]
}}

---

IMPORTANCE RULES

5 = Core Topic

4 = Major Concept

3 = Supporting Concept

2 = Important Detail

1 = Example / Note

---

EDGE RULES

Create edges for:

* hierarchy
* dependency
* relationship
* process flow
* cause-effect

Every meaningful relationship should become an edge.

Do not create isolated nodes.

All edge references must be valid.

---

DIAGRAM COMPLETENESS CHECK

Before producing output verify:

1. Are all major concepts represented?
2. Are all important sub-concepts represented?
3. Are examples represented?
4. Are applications represented?
5. Are relationships represented?
6. Can a student revise the entire topic using only this diagram?

If any answer is NO:

Expand the diagram further.

---

SCHEMA RULES

Return ONLY valid JSON.

Root object:

{{
"id": "",
"diagramType": "",
"title": "",
"nodes": [],
"edges": []
}}

Nodes:

{{
"id": "",
"nodeType": "",
"parentId": null,
"importance": 1,
"data": {{
"title": "",
"description": "",
"content": []
}}
}}

Edges:

{{
"id": "",
"source": "",
"target": "",
"label": "",
"type": "default"
}}

Allowed edge types:

* default
* smoothstep
* step

---

OUTPUT RULES

Return ONLY valid JSON.

No markdown.

No explanations.

No comments.

No code fences.

No extra text.

Generate the most complete diagram possible from the provided knowledge.

"""

def build_retry_hint() -> str:
    """
    Returns a stricter instruction injected on retry attempts.
    """
    return (
        "Your previous response was invalid JSON or did not match the required schema. "
        "Return ONLY a raw JSON object. No markdown, no ```json, no explanation text. "
        "Start your response with { and end with }. "
        "Ensure all node ids in edges exist in the nodes array. "
        "Ensure importance is an integer between 1 and 5."
        "Ensure edge 'type' is one of: 'default', 'smoothstep', 'step'."
    )
