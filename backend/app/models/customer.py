# from datetime import datetime
# from typing import Optional
# from pydantic import BaseModel, EmailStr

# class Customer(BaseModel):
#     name: str
#     email: EmailStr
#     phone: Optional[str] = None
#     company: Optional[str] = None
#     status: str = "active"  # active, inactive, suspended
#     created_at: datetime = datetime.utcnow()
#     updated_at: datetime = datetime.utcnow()

# class CustomerResponse(Customer):
#     id: str

# class CustomerUpdate(BaseModel):
#     name: Optional[str] = None
#     email: Optional[EmailStr] = None
#     phone: Optional[str] = None
#     company: Optional[str] = None
#     status: Optional[str] = None
#     updated_at: datetime = datetime.utcnow()



from pydantic import BaseModel, EmailStr
from typing import Optional

class Customer(BaseModel):
    name: str
    email: EmailStr
    phone: str
    # 👇 Thêm mật khẩu (Optional để không lỗi dữ liệu cũ, nhưng khi tạo mới bắt buộc nhập)
    password: Optional[str] = "123456" 
    plan: str = "Basic"
    status: str = "active"
    role: str = "user"