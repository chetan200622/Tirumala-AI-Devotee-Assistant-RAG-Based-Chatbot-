from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class DocumentMetadata(BaseModel):
    id: str = Field(..., example="doc_98765")
    filename: str = Field(..., example="TTD_Official_Guidelines_2024.pdf")
    title: str = Field(..., example="TTD Official Darshan Guidelines 2024")
    category: str = Field("General", example="Darshan")
    file_size_bytes: int = Field(..., example=1048576)
    total_pages: int = Field(0, example=12)
    total_chunks: int = Field(0, example=48)
    status: str = Field("indexed", example="indexed") # 'pending', 'extracting', 'embedding', 'indexed', 'failed'
    created_at: str = Field(..., example="2026-07-25T20:00:00Z")

class DocumentUploadResponse(BaseModel):
    message: str = Field("Document uploaded successfully and queued for indexing.")
    document: DocumentMetadata

class DocumentListResponse(BaseModel):
    total_count: int = Field(..., example=5)
    documents: List[DocumentMetadata]
