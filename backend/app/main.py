import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.mongodb import connect_to_mongo, close_mongo_connection

# 1. Import tất cả các routes
import app.routes.auth as auth
import app.routes.customers as customers
import app.routes.servers as servers
import app.routes.plans as plans
import app.routes.dashboard as dashboard
import app.routes.notifications as notifications
import app.routes.logs as logs
import app.routes.contacts as contacts
app = FastAPI(title="Admin Panel API", version="1.0.0")

origins = [
    "http://localhost:3000",
    "http://150.95.113.31",      # IP Server (cho Frontend)
    "http://150.95.113.31:3000", # Nếu frontend chạy port khác
    "*"                        
    "https://admin.internquangcao.site"
]
# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. Đăng ký Routers (Chú ý kỹ phần prefix)

# Auth: /auth/login, /auth/register
app.include_router(auth.router, prefix="/auth", tags=["auth"])

# Customers: /customers (Vì trong file customer mình để là "")
app.include_router(customers.router, prefix="/customers", tags=["customers"]) 

# Servers: /servers
app.include_router(servers.router, prefix="/servers", tags=["servers"])

# Logs: /logs
app.include_router(logs.router, prefix="/logs", tags=["logs"])

# Dashboard: /dashboard
app.include_router(dashboard.router, prefix="/dashboard", tags=["dashboard"])

# Notifications: /notifications
app.include_router(notifications.router, prefix="/notifications", tags=["notifications"])

# Plans & Payments: 
# ⚠️ ĐẶC BIỆT: File plans.py đã tự định nghĩa /plans và /payments bên trong nó
# Nên ở đây ta KHÔNG để prefix (để prefix="" hoặc bỏ hẳn tham số prefix)
app.include_router(plans.router, tags=["plans_payments"])
app.include_router(contacts.router, prefix="/contacts", tags=["contacts"])


@app.on_event("startup")
async def startup_event():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_event():
    await close_mongo_connection()

@app.get("/")
async def root():
    return {"message": "Admin Panel API is running"}

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)