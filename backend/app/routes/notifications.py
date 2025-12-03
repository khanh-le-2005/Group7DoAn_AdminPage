from fastapi import APIRouter
from app.database.mongodb import get_database
from app.models.notification import Notification
from app.utils.email import send_email_async 
import asyncio

router = APIRouter()

@router.get("")
async def get_notifications():
    db = get_database()
    notifs = []
    async for n in db.notifications.find().sort("created_at", -1):
        n["id"] = str(n["_id"])
        if "_id" in n: del n["_id"]
        notifs.append(n)
    return notifs

@router.post("")
async def send_notification(notif: Notification):
    db = get_database()
    
    # Debug
    print(f"📩 NHẬN YÊU CẦU: Target={notif.target} | Email={notif.specific_email}")

    # 1. Lưu vào DB
    new_notif = notif.dict()
    result = await db.notifications.insert_one(new_notif)
    
    recipient_emails = []

    # 2. Logic tìm người nhận
    
    # Ưu tiên gửi riêng nếu có email cụ thể
    if notif.specific_email and len(notif.specific_email.strip()) > 5:
        print(f"🎯 Gửi riêng cho: {notif.specific_email}")
        recipient_emails = [notif.specific_email]
        
    else:
        print("📢 Đang lấy danh sách từ bảng CUSTOMERS...")
        
        # 👇 SỬA QUAN TRỌNG: Đổi db.users thành db.customers
        if notif.target == "all":
            # Lấy tất cả khách hàng
            async for cus in db.customers.find({}, {"email": 1}):
                if "email" in cus: recipient_emails.append(cus["email"])
                
        elif notif.target == "user":
            # Nếu logic của bạn: User là khách hàng thường
            async for cus in db.customers.find({"role": "user"}, {"email": 1}):
                if "email" in cus: recipient_emails.append(cus["email"])
            # Nếu trong bảng customers bạn chưa lưu field "role", tạm thời dùng logic lấy hết:
            if not recipient_emails: 
                 async for cus in db.customers.find({}, {"email": 1}):
                    if "email" in cus: recipient_emails.append(cus["email"])

        elif notif.target == "enterprise":
            async for cus in db.customers.find({"role": "enterprise"}, {"email": 1}):
                if "email" in cus: recipient_emails.append(cus["email"])

    # Loại bỏ trùng lặp
    recipient_emails = list(set(recipient_emails))
    
    print(f"📨 DANH SÁCH SẼ GỬI ({len(recipient_emails)} người): {recipient_emails}")

    if not recipient_emails:
        print("⚠️ Không tìm thấy khách hàng nào! Gửi test về Admin.")
        recipient_emails = [notif.sender_email]

    # 3. Gửi Email
    html_body = f"<h1>{notif.title}</h1><p>{notif.message}</p>"
    asyncio.create_task(send_email_async(notif.title, recipient_emails, html_body))
    
    return {"id": str(result.inserted_id), "message": "Success"}