import asyncio
import sys
import os

# Thêm thư mục app vào path để import
sys.path.append(os.path.join(os.path.dirname(__file__), 'app'))

from database.mongodb import connect_to_mongo, get_database
from utils.security import verify_password, get_password_hash

async def check_admin_user():
    await connect_to_mongo()
    db = get_database()
    
    print("🔍 Checking users in database...")
    
    # Đếm tổng số users
    user_count = await db.users.count_documents({})
    print(f"📊 Total users in database: {user_count}")
    
    # Liệt kê tất cả users
    print("\n👥 All users:")
    async for user in db.users.find():
        print(f" - Username: {user.get('username')}, Email: {user.get('email')}")
    
    # Tìm user admin cụ thể
    print("\n🔎 Looking for admin user...")
    admin_user = await db.users.find_one({"username": "admin"})
    
    if admin_user:
        print("✅ Tìm thấy user admin:")
        print(f"   Username: {admin_user['username']}")
        print(f"   Email: {admin_user['email']}")
        print(f"   Password hash: {admin_user['password'][:50]}...")
        print(f"   Is Active: {admin_user.get('is_active', True)}")
        
        # Test password
        print("\n🔐 Testing passwords:")
        test_passwords = ["admin123", "123456", "password"]
        
        for pwd in test_passwords:
            is_correct = verify_password(pwd, admin_user["password"])
            print(f"   Password '{pwd}': {'✅ CORRECT' if is_correct else '❌ WRONG'}")
        
    else:
        print("❌ Không tìm thấy user admin")
        print("\n🔄 Tạo user admin mới...")
        
        new_admin = {
            "username": "admin",
            "email": "admin@example.com", 
            "password": get_password_hash("admin123"),
            "is_active": True,
            "created_at": "2024-01-13T10:30:00.000000"
        }
        
        result = await db.users.insert_one(new_admin)
        print(f"✅ Đã tạo user admin mới:")
        print(f"   Username: admin")
        print(f"   Password: admin123")
        print(f"   Email: admin@example.com")

if __name__ == "__main__":
    asyncio.run(check_admin_user())