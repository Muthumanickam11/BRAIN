"""Mock authentication router for prototype."""

from __future__ import annotations

from typing import Any, Dict
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr


router = APIRouter(tags=["auth"])


class AuthRequest(BaseModel):
    email: EmailStr
    password: str


@router.post("/auth/login")
def login(req: AuthRequest) -> Dict[str, Any]:
    """Mock login endpoint."""
    # For prototype, accept any valid email/password
    if "fail" in req.email:
         raise HTTPException(status_code=401, detail="Invalid credentials")
    
    return {
        "status": "ok",
        "message": "Login successful",
        "user": {"email": req.email, "id": "user_mock_123"}
    }


@router.post("/auth/signup")
def signup(req: AuthRequest) -> Dict[str, Any]:
    """Mock signup endpoint."""
    return {
        "status": "ok",
        "message": "User created",
        "user": {"email": req.email, "id": "user_mock_123"}
    }
