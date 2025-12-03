# from fastapi import APIRouter, Depends, HTTPException, Query
# from app.database.mongodb import get_database
# from app.models.log import Log, LogResponse
# from app.routes.auth import get_current_user
# from bson import ObjectId
# from typing import List, Optional
# from datetime import datetime, timedelta

# router = APIRouter(prefix="/logs", tags=["logs"])

# @router.get("/", response_model=List[LogResponse])
# async def get_logs(
#     skip: int = Query(0, ge=0),
#     limit: int = Query(100, ge=1, le=1000),
#     level: Optional[str] = Query(None),
#     days: Optional[int] = Query(None),
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
    
#     # Build query filter
#     query = {}
    
#     if level:
#         query["level"] = level
    
#     if days:
#         start_date = datetime.utcnow() - timedelta(days=days)
#         query["created_at"] = {"$gte": start_date}
    
#     logs = []
#     async for log in db.logs.find(query).sort("created_at", -1).skip(skip).limit(limit):
#         log["id"] = str(log["_id"])
#         logs.append(LogResponse(**log))
    
#     return logs

# @router.post("/", response_model=LogResponse)
# async def create_log(
#     log: Log,
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
    
#     log_dict = log.dict()
#     result = await db.logs.insert_one(log_dict)
#     log_dict["id"] = str(result.inserted_id)
    
#     return LogResponse(**log_dict)

# @router.get("/stats")
# async def get_log_stats(current_user: dict = Depends(get_current_user)):
#     db = get_database()
    
#     # Get log count by level
#     level_stats = {}
#     async for stat in db.logs.aggregate([
#         {"$group": {"_id": "$level", "count": {"$sum": 1}}}
#     ]):
#         level_stats[stat["_id"]] = stat["count"]
    
#     # Get recent logs count (last 7 days)
#     week_ago = datetime.utcnow() - timedelta(days=7)
#     recent_count = await db.logs.count_documents({
#         "created_at": {"$gte": week_ago}
#     })
    
#     return {
#         "level_stats": level_stats,
#         "recent_logs_count": recent_count,
#         "total_logs": await db.logs.count_documents({})
#     }

from fastapi import APIRouter
from app.database.mongodb import get_database
# Import hàm lấy alarm giả lập (AlienVault)
from app.utils.alienvault import get_alienvault_alarms 

router = APIRouter()

# 👇 1. Route lấy log thường: Để chuỗi rỗng "" (tương ứng với /logs)
@router.get("") 
async def get_system_logs():
    db = get_database()
    logs = []
    # Lấy 50 log mới nhất
    async for log in db.logs.find().sort("timestamp", -1).limit(50):
        log["id"] = str(log["_id"])
        if "_id" in log: del log["_id"]
        logs.append(log)
    return logs

# 👇 2. Route lấy cảnh báo AlienVault: (tương ứng với /logs/security-alarms)
@router.get("/security-alarms")
async def get_security_alarms():
    alarms = get_alienvault_alarms()
    return alarms