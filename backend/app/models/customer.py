from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr

class Customer(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    company: Optional[str] = None
    status: str = "active"  # active, inactive, suspended
    created_at: datetime = datetime.utcnow()
    updated_at: datetime = datetime.utcnow()

class CustomerResponse(Customer):
    id: str

class CustomerUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    company: Optional[str] = None
    status: Optional[str] = None
    updated_at: datetime = datetime.utcnow()