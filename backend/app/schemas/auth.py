from pydantic import BaseModel, EmailStr, Field
from typing import Optional

class LoginRequest(BaseModel):
    email: EmailStr = Field(..., example="admin@ttd.gov.in")
    password: str = Field(..., min_length=6, example="SecureAdminPassword123!")

class UserProfile(BaseModel):
    id: str = Field(..., example="00000000-0000-0000-0000-000000000001")
    email: str = Field(..., example="admin@ttd.gov.in")
    full_name: Optional[str] = Field("TTD Admin Portal User")
    role: str = Field(..., example="admin")

class LoginResponse(BaseModel):
    access_token: str = Field(..., example="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...")
    token_type: str = Field("bearer", example="bearer")
    user: UserProfile
