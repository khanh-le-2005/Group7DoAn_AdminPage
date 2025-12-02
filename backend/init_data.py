import asyncio
from app.database.mongodb import connect_to_mongo, get_database
from app.utils.security import get_password_hash
from datetime import datetime, timedelta

async def init_sample_data():
    await connect_to_mongo()
    db = get_database()
    
    # Tạo user mẫu
    sample_user = {
        "username": "admin",
        "email": "admin@example.com",
        "password": get_password_hash("admin123"),
        "is_active": True,
        "created_at": datetime.utcnow()
    }
    
    # Kiểm tra nếu user chưa tồn tại
    if not await db.users.find_one({"username": "admin"}):
        await db.users.insert_one(sample_user)
        print("✅ Sample user created: admin/admin123")
    
    # Tạo customers mẫu
    sample_customers = [
        {
            "name": "John Doe",
            "email": "john@example.com",
            "phone": "+1234567890",
            "company": "Tech Corp",
            "status": "active",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "name": "Jane Smith",
            "email": "jane@example.com",
            "phone": "+0987654321",
            "company": "Business Inc",
            "status": "active",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    ]
    
    for customer in sample_customers:
        if not await db.customers.find_one({"email": customer["email"]}):
            await db.customers.insert_one(customer)
    
    print("✅ Sample customers created")
    
    # Tạo servers mẫu
    sample_servers = [
        {
            "name": "Web Server 01",
            "ip_address": "192.168.1.100",
            "status": "active",
            "type": "web",
            "location": "Data Center A",
            "cpu": "4 cores",
            "memory": "16GB",
            "storage": "500GB SSD",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "name": "Database Server 01",
            "ip_address": "192.168.1.101",
            "status": "maintenance",
            "type": "database",
            "location": "Data Center B",
            "cpu": "8 cores",
            "memory": "32GB",
            "storage": "1TB SSD",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    ]
    
    for server in sample_servers:
        if not await db.servers.find_one({"name": server["name"]}):
            await db.servers.insert_one(server)
    
    print("✅ Sample servers created")
    
    # Tạo plans mẫu
    sample_plans = [
        {
            "name": "Basic Plan",
            "description": "Perfect for small businesses",
            "price": 29.99,
            "duration": "monthly",
            "features": ["10GB Storage", "100GB Bandwidth", "24/7 Support"],
            "is_active": True,
            "created_at": datetime.utcnow()
        },
        {
            "name": "Pro Plan",
            "description": "For growing businesses",
            "price": 59.99,
            "duration": "monthly",
            "features": ["50GB Storage", "500GB Bandwidth", "Priority Support"],
            "is_active": True,
            "created_at": datetime.utcnow()
        }
    ]
    
    for plan in sample_plans:
        if not await db.plans.find_one({"name": plan["name"]}):
            await db.plans.insert_one(plan)
    
    print("✅ Sample plans created")
    
    print("🎉 Sample data initialization completed!")

if __name__ == "__main__":
    asyncio.run(init_sample_data())