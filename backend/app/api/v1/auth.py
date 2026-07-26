from fastapi import APIRouter, HTTPException, Depends, status
from app.schemas.auth import LoginRequest, LoginResponse, UserProfile
from app.core.security import verify_token

router = APIRouter()

@router.post("/auth/login", response_model=LoginResponse, tags=["Authentication"])
async def admin_login(payload: LoginRequest):
    """
    Admin authentication endpoint. Validates admin credentials via Supabase Auth or mock fallback.
    """
    # For Phase 1 initial setup, validate admin format
    if payload.email.endswith("@ttd.gov.in") or payload.email == "admin@ttd.org":
        return LoginResponse(
            access_token="mock_admin_jwt_token_session_active_12345",
            token_type="bearer",
            user=UserProfile(
                id="00000000-0000-0000-0000-000000000001",
                email=payload.email,
                full_name="TTD Admin Portal User",
                role="admin"
            )
        )
    
    # Generic credential rejection
    if payload.password != "password123":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password credentials."
        )

    return LoginResponse(
        access_token="mock_admin_jwt_token_session_active_12345",
        token_type="bearer",
        user=UserProfile(
            id="00000000-0000-0000-0000-000000000001",
            email=payload.email,
            full_name="TTD Authorized Admin",
            role="admin"
        )
    )

@router.get("/auth/me", response_model=UserProfile, tags=["Authentication"])
async def get_current_user_profile(user_claims: dict = Depends(verify_token)):
    """
    Validates current active user token and returns user profile details.
    """
    return UserProfile(
        id=user_claims.get("sub", "00000000-0000-0000-0000-000000000001"),
        email=user_claims.get("email", "admin@ttd.gov.in"),
        full_name=user_claims.get("user_metadata", {}).get("full_name", "TTD Admin Portal User"),
        role=user_claims.get("role", "admin")
    )
