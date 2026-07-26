import uuid
from fastapi import APIRouter
from app.schemas.chat import ChatRequest, ChatResponse, SourceCitation

router = APIRouter()

@router.post("/chat", response_model=ChatResponse, tags=["Chat"])
async def process_chat_query(payload: ChatRequest):
    """
    Placeholder endpoint for Devotee AI Chat in Phase 1.
    RAG retrieval, query rewriting, and LLM streaming logic will be integrated in Phase 2 & 3.
    """
    session_id = payload.session_id or f"sess_{uuid.uuid4().hex[:12]}"
    
    # Static placeholder responses based on topic keywords
    query_lower = payload.message.lower()
    
    if "dress" in query_lower:
        response_text = "According to official TTD guidelines, male devotees are requested to wear Dhoti/Pyjama with Shirt or Kurta. Female devotees should wear Saree, Half-Saree, or Chudidhar with Dupatta."
        citations = [
            SourceCitation(
                document_id="doc_dress_code_01",
                document_name="TTD_Dress_Code_Guidelines.pdf",
                page_number=1,
                section_title="Devotee Dress Code Requirements",
                snippet="Male devotees: Dhoti or Kurta Pyjama. Female devotees: Saree or Chudidhar with Dupatta."
            )
        ]
    elif "300" in query_lower or "special entry" in query_lower:
        response_text = "₹300 Special Entry Darshan tickets can be booked online through the official TTD portal. Devotees are provided 1 free laddu with each ticket."
        citations = [
            SourceCitation(
                document_id="doc_darshan_02",
                document_name="TTD_Special_Entry_Darshan_Rules.pdf",
                page_number=2,
                section_title="Special Entry Quotas & Laddu Distribution",
                snippet="Each ₹300 Special Entry Darshan ticket includes 1 free laddu prasadam."
            )
        ]
    else:
        response_text = f"Welcome to the Tirumala AI Devotee Assistant. (Phase 1 Infrastructure Active). You asked: '{payload.message}'. RAG knowledge processing will be connected in Phase 2."
        citations = []

    return ChatResponse(
        response=response_text,
        session_id=session_id,
        citations=citations,
        is_fallback=False,
        latency_ms=45
    )
