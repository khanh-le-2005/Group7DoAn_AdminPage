import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database.mongodb import connect_to_mongo, close_mongo_connection

# Import các routes
import app.routes.auth as auth
import app.routes.customers as customers
import app.routes.servers as servers
import app.routes.plans as plans
import app.routes.dashboard as dashboard
import app.routes.notifications as notifications
import app.routes.logs as logs

app = FastAPI(title="Admin Panel API", version="1.0.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Đăng ký Routers (Chú ý các dòng prefix)
app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(customers.router, prefix="/customers", tags=["customers"]) 
app.include_router(servers.router, prefix="/servers", tags=["servers"])
app.include_router(plans.router, prefix="/plans", tags=["plans"])
app.include_router(dashboard.router, prefix="/dashboard", tags=["dashboard"])
app.include_router(notifications.router, prefix="/notifications", tags=["notifications"])

# 👇 DÒNG QUAN TRỌNG VỪA SỬA:
app.include_router(logs.router, prefix="/logs", tags=["logs"]) 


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