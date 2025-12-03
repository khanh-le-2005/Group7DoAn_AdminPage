from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional

class Notification(BaseModel):
    title: str
    message: str
    target: str
    sender_email: str
    # 👇 THÊM DÒNG NÀY (Cho phép nhận email cụ thể, có thể null)
    specific_email: Optional[str] = None 
    
    status: str = "Đã gửi"
    created_at: datetime = Field(default_factory=datetime.utcnow)

class NotificationResponse(Notification):
    id: str