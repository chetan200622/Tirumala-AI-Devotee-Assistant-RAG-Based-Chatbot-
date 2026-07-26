from pydantic import BaseModel, Field
from typing import List, Optional

class ChatMessage(BaseModel):
    role: str = Field(..., example="user") # 'user' or 'assistant'
    content: str = Field(..., example="What are the timings for ₹300 Special Entry Darshan?")

class ChatRequest(BaseModel):
    message: str = Field(..., example="What are the timings for ₹300 Special Entry Darshan?")
    session_id: Optional[str] = Field(None, example="sess_12345")
    history: Optional[List[ChatMessage]] = Field(default=[], example=[])

class SourceCitation(BaseModel):
    document_id: str = Field(..., example="doc_98765")
    document_name: str = Field(..., example="TTD_Official_Guidelines_2024.pdf")
    page_number: int = Field(..., example="4")
    section_title: Optional[str] = Field("Special Entry Darshan Rules")
    snippet: str = Field(..., example="Special Entry Darshan (₹300) slots are released online...")

class ChatResponse(BaseModel):
    response: str = Field(..., example="₹300 Special Entry Darshan slots are available online...")
    session_id: str = Field(..., example="sess_12345")
    citations: List[SourceCitation] = Field(default=[])
    is_fallback: bool = Field(False)
    latency_ms: int = Field(..., example=320)
