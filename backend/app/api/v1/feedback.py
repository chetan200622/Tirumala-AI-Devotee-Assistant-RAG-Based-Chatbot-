import uuid
from fastapi import APIRouter
from app.schemas.feedback import FeedbackCreateRequest, FeedbackResponse

router = APIRouter()

@router.post("/feedback", response_model=FeedbackResponse, tags=["Feedback"])
async def submit_feedback(payload: FeedbackCreateRequest):
    """
    Endpoint for devotees to rate chatbot responses (👍 Helpful / 👎 Not Helpful) with optional comments.
    """
    feedback_id = f"fb_{uuid.uuid4().hex[:8]}"
    return FeedbackResponse(
        id=feedback_id,
        status="recorded",
        message="Thank you! Your feedback helps us improve the Tirumala AI Devotee Assistant."
    )
