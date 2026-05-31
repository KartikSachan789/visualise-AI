# AI Knowledge Visualization Engine — Backend

Converts arbitrary user content into a **Universal Diagram Schema v1.0** JSON response
using a multi-stage Gemini AI pipeline.

---

## Tech Stack

- **Python 3.11+**
- **FastAPI** — web framework
- **Pydantic v2** — schema validation
- **Google Gemini API** — AI backbone
- **python-dotenv / pydantic-settings** — config management

---

## Installation

```bash
# 1. Clone and navigate to the backend folder
cd backend

# 2. Create a virtual environment
python -m venv venv

# 3. Activate it
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# 4. Install dependencies
pip install -r requirements.txt
```

---

## Environment Setup

```bash
# Copy the example file
copy .env.example .env      # Windows
cp .env.example .env        # macOS/Linux

# Open .env and set your Gemini API key
GEMINI_API_KEY=your_key_here
```

Get a free Gemini API key at: https://aistudio.google.com/app/apikey

---

## Running Locally

```bash
# From the backend/ directory (with venv active)
uvicorn app.main:app --reload
```

The server starts at: **http://127.0.0.1:8000**

- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc:       http://127.0.0.1:8000/redoc
- Health:      http://127.0.0.1:8000/health

---

## Testing the Endpoint

### Using curl

```bash
curl -X POST http://127.0.0.1:8000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"text": "Machine learning is a subset of AI. It includes supervised learning, unsupervised learning, and reinforcement learning."}'
```

### Using PowerShell

```powershell
$body = '{"text": "Machine learning is a subset of AI..."}'
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/v1/analyze" -Method POST -Body $body -ContentType "application/json"
```

---

## Example Requests

### Theory / Academic Content
```json
{
  "text": "Photosynthesis is the process by which plants convert sunlight into glucose. It has two stages: the light-dependent reactions and the Calvin cycle."
}
```
→ Returns a **mind_map** diagram.

### Process / Workflow
```json
{
  "text": "To deploy a web app: first commit your code, then push to GitHub, the CI pipeline runs tests, if tests pass the app deploys to staging, then QA reviews it, and finally it goes live."
}
```
→ Returns a **flowchart** diagram.

### Project Features / Architecture
```json
{
  "text": "Our e-commerce platform has a React frontend, a FastAPI backend, a PostgreSQL database, a Redis cache, and a Stripe payment service."
}
```
→ Returns an **architecture** diagram.

---

## Example Response

```json
{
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
        "content": ["Classification", "Regression"]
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
}
```

---

## Project Structure

```
backend/
├── app/
│   ├── main.py                         # FastAPI app factory
│   ├── config.py                       # Env-based settings
│   ├── routes/
│   │   └── analyze.py                  # POST /analyze
│   ├── services/
│   │   ├── gemini_client.py            # Gemini API wrapper
│   │   └── pipeline.py                 # 4-stage AI pipeline
│   ├── prompts/
│   │   ├── classification_prompt.py    # Stage 1 prompt
│   │   └── schema_generation_prompt.py # Stage 3+4 prompt
│   ├── schemas/
│   │   ├── diagram.py                  # Universal Diagram Schema models
│   │   └── requests.py                 # Request/response models
│   └── utils/
│       └── json_parser.py              # JSON extraction from LLM output
├── requirements.txt
├── .env.example
└── README.md
```

---

## Error Responses

All errors return a structured JSON body:

```json
{
  "detail": {
    "error": "pipeline_failure",
    "message": "The AI pipeline could not generate a valid diagram after multiple attempts.",
    "detail": "..."
  }
}
```

| Status | Error Code | Cause |
|---|---|---|
| 422 | validation_error | Empty or invalid request body |
| 503 | pipeline_failure | AI failed after all retries |
| 500 | internal_error | Unexpected server error |
