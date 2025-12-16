from fastapi import APIRouter, HTTPException
from app.database.mongodb import get_database
from app.models.customer import Customer
from bson import ObjectId # 👈 QUAN TRỌNG: Để tìm được đúng ID trong MongoDB
from app.utils.security import get_password_hash

router = APIRouter()

# 1. Lấy danh sách
@router.get("")
async def get_customers():
    db = get_database()
    customers = []
    async for customer in db.customers.find():
        customer["id"] = str(customer["_id"])
        if "_id" in customer: del customer["_id"]
        customers.append(customer)
    return customers

# 2. Tạo mới
@router.post("")
async def create_customer(customer: Customer):
    db = get_database()
    new_customer = customer.dict()
    result = await db.customers.insert_one(new_customer)
    return {"id": str(result.inserted_id), "message": "Customer created"}

# 3. Cập nhật (ĐÂY LÀ PHẦN BẠN ĐANG BỊ LỖI)
@router.put("/{id}")
async def update_customer(id: str, customer_data: dict):
    db = get_database()
    
    # Kiểm tra ID có hợp lệ không
    if not ObjectId.is_valid(id):
        raise HTTPException(status_code=400, detail="Invalid ID format")

    # Loại bỏ các trường không cần thiết nếu lỡ Frontend gửi lên
    if "_id" in customer_data: del customer_data["_id"]
    if "id" in customer_data: del customer_data["id"]

    # 👇 LỆNH CẬP NHẬT THẬT VÀO DB
    result = await db.customers.update_one(
        {"_id": ObjectId(id)}, # Tìm đúng người có ID này
        {"$set": customer_data} # Cập nhật dữ liệu mới
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Customer not found")
        
    return {"message": "Updated successfully"}

# 4. Xóa (Sửa luôn cho chắc ăn)
@router.delete("/{id}")
async def delete_customer(id: str):
    db = get_database()
    
    if not ObjectId.is_valid(id):
        raise HTTPException(status_code=400, detail="Invalid ID format")
        
    result = await db.customers.delete_one({"_id": ObjectId(id)})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Customer not found")
        
    return {"message": "Deleted successfully"}


@router.post("")
async def create_customer(customer: Customer):
    db = get_database()
    
    # Check email trùng
    if await db.customers.find_one({"email": customer.email}):
        raise HTTPException(status_code=400, detail="Email đã tồn tại")

    customer_dict = customer.dict()
    
    # 👇 Mã hóa mật khẩu trước khi lưu
    # Nếu admin không nhập pass thì lấy mặc định 123456
    raw_password = customer_dict.get("password") or "123456"
    customer_dict["password"] = get_password_hash(raw_password)
    
    result = await db.customers.insert_one(customer_dict)
    return {"id": str(result.inserted_id), "message": "Customer created"}