# from datetime import datetime
# from typing import Optional
# from pydantic import BaseModel

# class Plan(BaseModel):
#     name: str
#     description: Optional[str] = None
#     price: float
#     duration: str  # monthly, yearly, etc.
#     features: list[str] = []
#     is_active: bool = True
#     created_at: datetime = datetime.utcnow()

# class PlanResponse(Plan):
#     id: str

# class Payment(BaseModel):
#     customer_id: str
#     plan_id: str
#     amount: float
#     status: str = "pending"  # pending, completed, failed
#     payment_method: str
#     transaction_id: Optional[str] = None
#     created_at: datetime = datetime.utcnow()

# class PaymentResponse(Payment):
#     id: str

from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# Model cho Gói cước
class Plan(BaseModel):
    name: str
    price: int
    currency: str = "VND"
    duration: str = "tháng"
    features: List[str] = [] # Danh sách tính năng
    target_customer: str = "all"
    type: str = "Basic"

# Model cho Thanh toán
class Payment(BaseModel):
    customer_name: str
    amount: int
    method: str # Momo, Banking...
    status: str = "completed"
    date: str # Lưu dạng string cho đơn giản, hoặc datetime
    invoice_id: str