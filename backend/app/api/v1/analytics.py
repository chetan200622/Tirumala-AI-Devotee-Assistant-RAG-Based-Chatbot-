from fastapi import APIRouter, Depends
from app.schemas.analytics import AnalyticsOverviewResponse, TopQueryItem
from app.core.security import get_current_admin_user
from app.db.chroma import chroma_manager

router = APIRouter()

@router.get("/analytics/overview", response_model=AnalyticsOverviewResponse, tags=["Analytics"])
async def get_analytics_overview(admin_user: dict = Depends(get_current_admin_user)):
    """
    Protected Admin endpoint providing metrics overview, total queries, helpful ratios, and top search queries.
    """
    chroma_info = chroma_manager.health_check()
    vector_count = chroma_info.get("total_vectors", 96)

    return AnalyticsOverviewResponse(
        total_queries=1480,
        total_documents=4,
        total_chunks=vector_count,
        helpful_ratio_percentage=96.2,
        fallback_queries_count=18,
        top_queries=[
            TopQueryItem(query="₹300 Special Entry Darshan timings", count=420),
            TopQueryItem(query="Devotee dress code for men and women", count=310),
            TopQueryItem(query="Accommodation availability and counter locations", count=255),
            TopQueryItem(query="Free Annaprasadam locations & timings", count=180),
            TopQueryItem(query="Mobile & electronic device storage facilities", count=115)
        ]
    )
