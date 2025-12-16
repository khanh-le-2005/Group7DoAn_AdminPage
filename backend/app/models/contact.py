from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class Contact(BaseModel):
    name: str
    email: EmailStr
    message: str
    status: str = "new" # new, read, replied
    created_at: datetime = datetime.utcnow()