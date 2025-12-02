from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class Log(BaseModel):
    level: str  # info, warning, error, critical
    message: str
    module: Optional[str] = None
    user_id: Optional[str] = None
    ip_address: Optional[str] = None
    created_at: datetime = datetime.utcnow()

class LogResponse(Log):
    id: str