from fastapi import APIRouter, Depends
from app.database.mongodb import get_database
from app.routes.auth import get_current_user
from typing import Dict

router = APIRouter(prefix="/dashboard", tags=["dashboard"])

@router.get("/stats")
async def get_dashboard_stats(current_user: dict = Depends(get_current_user)):
    db = get_database()
    
    # Get counts for different entities
    total_customers = await db.customers.count_documents({})
    total_servers = await db.servers.count_documents({})
    total_plans = await db.plans.count_documents({})
    
    # Get server status distribution
    server_status = {}
    async for server in db.servers.aggregate([
        {"$group": {"_id": "$status", "count": {"$sum": 1}}}
    ]):
        server_status[server["_id"]] = server["count"]
    
    # Get customer status distribution
    customer_status = {}
    async for customer in db.customers.aggregate([
        {"$group": {"_id": "$status", "count": {"$sum": 1}}}
    ]):
        customer_status[customer["_id"]] = customer["count"]
    
    return {
        "total_customers": total_customers,
        "total_servers": total_servers,
        "total_plans": total_plans,
        "server_status": server_status,
        "customer_status": customer_status
    }