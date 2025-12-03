import os
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType
from dotenv import load_dotenv
from typing import List

load_dotenv()

print(f"User: {os.getenv('MAIL_USERNAME')}")
print(f"Pass: {os.getenv('MAIL_PASSWORD')}")

# Cấu hình lấy từ file .env
conf = ConnectionConfig(
    MAIL_USERNAME=os.getenv("MAIL_USERNAME", "admin@gmail.com"),
    MAIL_PASSWORD=os.getenv("MAIL_PASSWORD", "mat_khau_ung_dung"),
    MAIL_FROM=os.getenv("MAIL_FROM", "admin@gmail.com"),
    MAIL_PORT=int(os.getenv("MAIL_PORT", 587)),
    MAIL_SERVER=os.getenv("MAIL_SERVER", "smtp.gmail.com"),
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=True
)

async def send_email_async(subject: str, email_to: List[str], body: str):
    # Nếu danh sách email rỗng thì không gửi
    if not email_to:
        return False
        
    message = MessageSchema(
        subject=subject,
        recipients=email_to,
        body=body,
        subtype=MessageType.html
    )

    fm = FastMail(conf)
    try:
        await fm.send_message(message)
        print(f"📧 Đã gửi email đến {len(email_to)} người")
        return True
    except Exception as e:
        print(f"❌ Lỗi gửi email: {e}")
        return False