from pydantic import BaseModel, Field
from typing import List, Dict, Any

class TopQueryItem(BaseModel):
    query: str = Field(..., example="₹300 Special Entry Darshan timings")
    count: int = Field(..., example=142)

class AnalyticsOverviewResponse(BaseModel):
    total_queries: int = Field(..., example=1250)
    total_documents: int = Field(..., example=8)
    total_chunks: int = Field(..., example=340)
    helpful_ratio_percentage: float = Field(..., example=94.5)
    fallback_queries_count: int = Field(..., example=12)
    top_queries: List[TopQueryItem]
