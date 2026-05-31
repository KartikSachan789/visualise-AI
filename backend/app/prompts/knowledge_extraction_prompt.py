# knowledge_extraction_prompt.py
# Builds the Stage 2 prompt that extracts structured knowledge from raw text.

def build_knowledge_extraction_prompt(text: str, category: str) -> str:
    """
    Build the knowledge extraction prompt for Stage 2.
    """
    return f"""You are a knowledge extraction engine.
Your task is to analyze the user's content and extract all meaningful concepts, entities, and relationships.

CONTENT TYPE: {category}

RULES:
* Extract the main topic.
* Extract all major concepts, sub-concepts, and definitions.
* Identify hierarchical and sequential relationships.
* Do not summarize or remove details.
* Output structured markdown (headings, bullet points) representing the knowledge.

DEPTH EXTRACTION RULES

Do not stop at major concepts.

For every major concept:

1. Extract its important sub-concepts.
2. Extract definitions.
3. Extract examples.
4. Extract applications.
5. Extract related principles.

Repeat recursively until no meaningful educational concepts remain.

The output should represent the complete conceptual hierarchy of the content.

A concept should not remain a leaf node if the source text provides meaningful information about it.

CONTENT:
{text}
"""
