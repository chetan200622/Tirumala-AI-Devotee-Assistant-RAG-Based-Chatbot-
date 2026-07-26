from pydantic import BaseModel, Field
from typing import Optional, List

class FeedbackCreateRequest(BaseModel):
    session_id: Optional[str] = Field(None, example="sess_12345")
    query: str = Field(..., example="What are the dress code rules for men?")
    response: str = Field(..., example="Men are required to wear Dhoti or Pyjama with Shirt...")
    rating: str = Field(..., example="helpful") # 'helpful' or 'unhelpful'
    comment: Optional[str] = Field(None, example="Clear and concise instructions.")

class FeedbackResponse(BaseModel):
    id: str = Field(..., example="fb_112233")
    status: str = Field("recorded", example="recorded")
    message: str = Field("Thank you for your feedback!")
