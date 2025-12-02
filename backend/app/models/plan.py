from datetime import datetime
from typing import Optional
from pydantic import BaseModel

class Plan(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    duration: str  # monthly, yearly, etc.
    features: list[str] = []
    is_active: bool = True
    created_at: datetime = datetime.utcnow()

class PlanResponse(Plan):
    id: str

class Payment(BaseModel):
    customer_id: str
    plan_id: str
    amount: float
    status: str = "pending"  # pending, completed, failed
    payment_method: str
    transaction_id: Optional[str] = None
    created_at: datetime = datetime.utcnow()

class PaymentResponse(Payment):
    id: str