from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from app.database.mongodb import get_database
from app.models.user import User, UserResponse, Token
from app.models.customer import Customer
from app.utils.security import verify_password, get_password_hash, create_access_token, verify_token
from datetime import timedelta, datetime
from pydantic import BaseModel, EmailStr

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

# --- Dependency lấy User hiện tại ---
async def get_current_user(token: str = Depends(oauth2_scheme)):
    payload = verify_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    db = get_database()
    user = await db.users.find_one({"username": payload.get("sub")})
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
        )
    return user

# --- API Đăng ký cho Admin/Staff (Nội bộ) ---
@router.post("/register", response_model=UserResponse)
async def register(user: User):
    db = get_database()
    
    if await db.users.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already registered")
    
    if await db.users.find_one({"username": user.username}):
        raise HTTPException(status_code=400, detail="Username already taken")
    
    user_dict = user.dict()
    user_dict["password"] = get_password_hash(user.password)
    
    result = await db.users.insert_one(user_dict)
    user_dict["id"] = str(result.inserted_id)
    
    return UserResponse(**user_dict)

# --- API Đăng nhập cho Admin/Staff ---
@router.post("/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends()):
    db = get_database()
    
    user = await db.users.find_one({"username": form_data.username})
    if not user or not verify_password(form_data.password, user["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
        )
    
    access_token_expires = timedelta(minutes=30)
    access_token = create_access_token(
        data={"sub": user["username"]}, expires_delta=access_token_expires
    )
    
    # 👇 ĐÃ SỬA: Thêm dòng return này (lúc nãy code bạn bị thiếu)
    return {"access_token": access_token, "token_type": "bearer"}

# --- API Lấy thông tin Admin hiện tại ---
@router.get("/me", response_model=UserResponse)
async def read_users_me(current_user: dict = Depends(get_current_user)):
    current_user["id"] = str(current_user["_id"])
    return UserResponse(**current_user)

# ==========================================
# 👇 PHẦN DÀNH CHO KHÁCH HÀNG (CUSTOMER) 👇
# ==========================================

# --- API Đăng nhập cho Khách hàng ---
@router.post("/customer/login")
async def login_customer(form_data: OAuth2PasswordRequestForm = Depends()):
    db = get_database()
    
    # Tìm trong bảng CUSTOMERS
    customer = await db.customers.find_one({"email": form_data.username})
    
    if not customer or not verify_password(form_data.password, customer["password"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Sai email hoặc mật khẩu",
        )
        
    if customer.get("status") != "active":
        raise HTTPException(status_code=400, detail="Tài khoản đã bị khóa")

    # Tạo Token
    access_token_expires = timedelta(minutes=60)
    access_token = create_access_token(
        data={"sub": customer["email"], "role": "customer", "name": customer["name"]},
        expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer", "user": {"name": customer["name"], "role": "customer"}}

# --- Schema cho Đăng ký Khách hàng ---
class CustomerRegisterRequest(BaseModel):
    name: str
    email: EmailStr
    password: str
    phone: str = ""

# --- API Đăng ký cho Khách hàng (BẠN ĐANG THIẾU CÁI NÀY) ---
@router.post("/customer/register")
async def register_customer(req: CustomerRegisterRequest):
    db = get_database()
    
    # Kiểm tra Email trùng
    if await db.customers.find_one({"email": req.email}):
        raise HTTPException(status_code=400, detail="Email này đã được sử dụng")

    # Tạo data khách hàng
    new_customer = {
        "name": req.name,
        "email": req.email,
        "password": get_password_hash(req.password),
        "phone": req.phone or "Chưa cập nhật",
        "plan": "Basic",
        "status": "active",
        "role": "user",
        "created_at": datetime.utcnow()
    }
    
    result = await db.customers.insert_one(new_customer)
    
    # Tự động tạo Token login luôn
    access_token_expires = timedelta(minutes=60)
    access_token = create_access_token(
        data={"sub": req.email, "role": "user", "name": req.name},
        expires_delta=access_token_expires
    )
    
    return {
        "message": "Đăng ký thành công",
        "access_token": access_token,
        "token_type": "bearer",
        "user": {"name": req.name, "role": "user", "email": req.email}
    }