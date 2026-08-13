"""Vercel ASGI entry for the ClearGlyph document-export API.

This module is intentionally minimal. Application composition lives in
``api.app.main``. Vercel Python Functions import ``app`` from this file.
"""

from api.app.main import app

__all__ = ["app"]
