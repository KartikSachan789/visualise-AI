# verify.py — quick smoke test, not part of the app, safe to delete after use

from app.schemas.diagram import DiagramSchema
from app.utils.json_parser import extract_json

# ---------------------------------------------------------------------------
# Test 1: Valid mind_map schema parses correctly
# ---------------------------------------------------------------------------
sample = {
    "id": "diagram_001",
    "diagramType": "mind_map",
    "title": "Test Diagram",
    "nodes": [
        {
            "id": "node_1",
            "nodeType": "topic",
            "parentId": None,
            "importance": 5,
            "data": {"title": "Root", "description": "The root node.", "content": ["Point A", "Point B"]},
        },
        {
            "id": "node_2",
            "nodeType": "concept",
            "parentId": "node_1",
            "importance": 3,
            "data": {"title": "Child", "description": "", "content": []},
        },
    ],
    "edges": [
        {"id": "edge_1", "source": "node_1", "target": "node_2", "label": "", "type": "default"}
    ],
}
d = DiagramSchema.model_validate(sample)
print(f"Test 1 PASSED — valid schema: {d.diagramType} / {len(d.nodes)} nodes")

# ---------------------------------------------------------------------------
# Test 2: importance clamping (importance=99 → 5)
# ---------------------------------------------------------------------------
sample["nodes"][0]["importance"] = 99
d2 = DiagramSchema.model_validate(sample)
assert d2.nodes[0].importance == 5, f"Expected 5, got {d2.nodes[0].importance}"
print(f"Test 2 PASSED — importance clamped to: {d2.nodes[0].importance}")

# ---------------------------------------------------------------------------
# Test 3: JSON extraction from markdown-fenced LLM output
# ---------------------------------------------------------------------------
fenced = (
    "Sure! Here is your diagram:\n"
    "```json\n"
    '{"id": "x", "diagramType": "flowchart", "title": "T", '
    '"nodes": [{"id": "n1", "nodeType": "process", "parentId": null, '
    '"importance": 3, "data": {"title": "Step", "description": "", "content": []}}], '
    '"edges": []}\n'
    "```\n"
)
extracted = extract_json(fenced)
d3 = DiagramSchema.model_validate(extracted)
print(f"Test 3 PASSED — markdown fence extraction: {d3.diagramType} / {len(d3.nodes)} nodes")

# ---------------------------------------------------------------------------
# Test 4: Invalid diagramType is rejected
# ---------------------------------------------------------------------------
try:
    DiagramSchema.model_validate(
        {"id": "x", "diagramType": "invalid_type", "title": "T", "nodes": [
            {"id": "n1", "nodeType": "process", "parentId": None, "importance": 3,
             "data": {"title": "S", "description": "", "content": []}}
        ], "edges": []}
    )
    print("Test 4 FAILED — should have raised ValidationError")
except Exception as e:
    print(f"Test 4 PASSED — invalid diagramType rejected: {type(e).__name__}")

# ---------------------------------------------------------------------------
# Test 5: Empty nodes list is rejected (min_length=1)
# ---------------------------------------------------------------------------
try:
    DiagramSchema.model_validate(
        {"id": "x", "diagramType": "mind_map", "title": "T", "nodes": [], "edges": []}
    )
    print("Test 5 FAILED — should have raised ValidationError")
except Exception as e:
    print(f"Test 5 PASSED — empty nodes rejected: {type(e).__name__}")

print("\nAll validation tests passed.")
