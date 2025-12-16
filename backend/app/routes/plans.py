from fastapi import APIRouter, HTTPException
from app.database.mongodb import get_database
from app.models.plan import Plan, Payment
from bson import ObjectId # 👈 Nhớ import cái này để xử lý ID

router = APIRouter()

# --- PLANS (GÓI CƯỚC) ---
@router.get("/plans")
async def get_plans():
    db = get_database()
    plans = []
    async for p in db.plans.find():
        p["id"] = str(p["_id"])
        if "_id" in p: del p["_id"]
        plans.append(p)
    return plans

@router.post("/plans")
async def create_plan(plan: Plan):
    db = get_database()
    new_plan = plan.dict()
    result = await db.plans.insert_one(new_plan)
    return {"id": str(result.inserted_id), "message": "Plan created"}

# 👇 API SỬA GÓI CƯỚC
@router.put("/plans/{id}")
async def update_plan(id: str, plan: Plan):
    db = get_database()
    if not ObjectId.is_valid(id):
        raise HTTPException(status_code=400, detail="Invalid ID")
    
    update_data = plan.dict()
    result = await db.plans.update_one({"_id": ObjectId(id)}, {"$set": update_data})
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Plan not found")
    return {"message": "Plan updated"}

# 👇 API XÓA GÓI CƯỚC
@router.delete("/plans/{id}")
async def delete_plan(id: str):
    db = get_database()
    if not ObjectId.is_valid(id):
        raise HTTPException(status_code=400, detail="Invalid ID")
        
    result = await db.plans.delete_one({"_id": ObjectId(id)})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Plan not found")
    return {"message": "Plan deleted"}

# --- PAYMENTS (Giữ nguyên) ---
@router.get("/payments")
async def get_payments():
    db = get_database()
    payments = []
    async for pay in db.payments.find().sort("date", -1):
        pay["id"] = str(pay["_id"])
        if "_id" in pay: del pay["_id"]
        payments.append(pay)
    return payments

@router.post("/payments")
async def create_payment(payment: Payment):
    db = get_database()
    new_pay = payment.dict()
    result = await db.payments.insert_one(new_pay)
    return {"id": str(result.inserted_id), "message": "Payment recorded"}