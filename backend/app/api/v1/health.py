from fastapi import APIRouter
from app.schemas.health import HealthCheckResponse
from app.db.chroma import chroma_manager
from app.db.supabase import supabase_manager

router = APIRouter()

@router.get("/health", response_model=HealthCheckResponse, tags=["Health"])
async def get_health_status():
    """
    Checks connection health for FastAPI backend, ChromaDB vector store, and Supabase PostgreSQL.
    """
    chroma_status = chroma_manager.health_check()
    supabase_status = supabase_manager.health_check()
    
    overall_status = "healthy" if chroma_status.get("status") in ["healthy", "connected"] else "degraded"
    
    return HealthCheckResponse(
        status=overall_status,
        app_name="Tirumala AI Devotee Assistant",
        version="1.1.0",
        chromadb_status=chroma_status,
        supabase_status=supabase_status
    )
