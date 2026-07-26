from pydantic import BaseModel, Field
from typing import Dict, Any

class HealthCheckResponse(BaseModel):
    status: str = Field(..., example="healthy")
    app_name: str = Field(..., example="Tirumala AI Devotee Assistant")
    version: str = Field(..., example="1.1.0")
    chromadb_status: Dict[str, Any]
    supabase_status: Dict[str, Any]
