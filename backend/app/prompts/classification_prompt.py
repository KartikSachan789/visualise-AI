# classification_prompt.py
# Builds the Stage 1 prompt that classifies user content into one of four categories.

VALID_CATEGORIES = ["theory", "study_notes", "process", "project_features"]

def build_classification_prompt(text: str) -> str:
    """
    Build the classification prompt for Stage 1.
    """
    return f"""You are a content classification engine.

Analyze the user's content and classify it into exactly one category.

CATEGORIES:

* theory
  Academic concepts, scientific topics, definitions, principles, models, subjects.

* study_notes
  Educational notes, revision material, lecture notes, summaries, textbook-style content.

* process
  Step-by-step workflows, procedures, algorithms, instructions, operational flows.

* project_features
  Product features, software systems, architecture descriptions, technical requirements, system components.

RULES:

* Return ONLY valid JSON.
* Return exactly one category.
* No explanations.
* No markdown.
* No extra text.

FORMAT:

{{
"category": "theory | study_notes | process | project_features"
}}

CONTENT:

{text}
"""
