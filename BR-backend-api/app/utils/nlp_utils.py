"""NLP utility placeholders for text cleaning and tokenization."""

from __future__ import annotations


def clean_text(text: str) -> str:
    """Return a lightly normalized version of text for the prototype."""

    return " ".join(text.split())


def tokenize(text: str) -> list[str]:
    """Very naive whitespace tokenization for testing only."""

    return text.split()


