"""Text extraction service with mock behavior for PDFs, text, and URLs.

For the prototype, we return realistic placeholders. Later, integrate with
`pdfplumber` for PDFs and `BeautifulSoup` for HTML pages.
"""

from __future__ import annotations

from typing import Optional


def extract_text_from_pdf(file_name: str, file_bytes: bytes) -> str:
    """Return mock text extracted from a PDF file."""

    # Placeholder: in real implementation, use pdfplumber to read text
    return f"Mock extracted text from PDF: {file_name} (size={len(file_bytes)} bytes)."


def extract_text_from_text_file(file_name: str, file_bytes: bytes) -> str:
    """Decode a plain text file as UTF-8 and return content or a mock string."""

    try:
        return file_bytes.decode("utf-8", errors="ignore")
    except Exception:
        return f"Mock extracted text from text file: {file_name}."


def extract_text_from_url(url: str, html: Optional[str] = None) -> str:
    """Return mock text extracted from an HTML page at the given URL."""

    # Placeholder: in real implementation, fetch and parse with BeautifulSoup
    return f"Mock extracted text from URL: {url}."


