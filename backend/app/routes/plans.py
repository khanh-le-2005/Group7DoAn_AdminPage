# from fastapi import APIRouter, Depends, HTTPException, Query
# from app.database.mongodb import get_database
# from app.models.plan import Plan, PlanResponse, Payment, PaymentResponse
# from app.routes.auth import get_current_user
# from bson import ObjectId
# from typing import List

# router = APIRouter(prefix="/plans", tags=["plans"])

# @router.get("/", response_model=List[PlanResponse])
# async def get_plans(
#     skip: int = Query(0, ge=0),
#     limit: int = Query(100, ge=1, le=1000),
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
#     plans = []
#     async for plan in db.plans.find().skip(skip).limit(limit):
#         plan["id"] = str(plan["_id"])
#         plans.append(PlanResponse(**plan))
#     return plans

# @router.post("/", response_model=PlanResponse)
# async def create_plan(
#     plan: Plan,
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
    
#     plan_dict = plan.dict()
#     result = await db.plans.insert_one(plan_dict)
#     plan_dict["id"] = str(result.inserted_id)
    
#     return PlanResponse(**plan_dict)

# @router.get("/{plan_id}", response_model=PlanResponse)
# async def get_plan(
#     plan_id: str,
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
    
#     if not ObjectId.is_valid(plan_id):
#         raise HTTPException(status_code=400, detail="Invalid plan ID")
    
#     plan = await db.plans.find_one({"_id": ObjectId(plan_id)})
#     if not plan:
#         raise HTTPException(status_code=404, detail="Plan not found")
    
#     plan["id"] = str(plan["_id"])
#     return PlanResponse(**plan)

# @router.put("/{plan_id}", response_model=PlanResponse)
# async def update_plan(
#     plan_id: str,
#     plan_update: Plan,
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
    
#     if not ObjectId.is_valid(plan_id):
#         raise HTTPException(status_code=400, detail="Invalid plan ID")
    
#     update_data = {k: v for k, v in plan_update.dict().items() if v is not None}
    
#     result = await db.plans.update_one(
#         {"_id": ObjectId(plan_id)},
#         {"$set": update_data}
#     )
    
#     if result.matched_count == 0:
#         raise HTTPException(status_code=404, detail="Plan not found")
    
#     updated_plan = await db.plans.find_one({"_id": ObjectId(plan_id)})
#     updated_plan["id"] = str(updated_plan["_id"])
    
#     return PlanResponse(**updated_plan)

# @router.delete("/{plan_id}")
# async def delete_plan(
#     plan_id: str,
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
    
#     if not ObjectId.is_valid(plan_id):
#         raise HTTPException(status_code=400, detail="Invalid plan ID")
    
#     result = await db.plans.delete_one({"_id": ObjectId(plan_id)})
    
#     if result.deleted_count == 0:
#         raise HTTPException(status_code=404, detail="Plan not found")
    
#     return {"message": "Plan deleted successfully"}

# # Payment routes
# @router.post("/payments", response_model=PaymentResponse)
# async def create_payment(
#     payment: Payment,
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
    
#     payment_dict = payment.dict()
#     result = await db.payments.insert_one(payment_dict)
#     payment_dict["id"] = str(result.inserted_id)
    
#     return PaymentResponse(**payment_dict)

# @router.get("/payments/", response_model=List[PaymentResponse])
# async def get_payments(
#     skip: int = Query(0, ge=0),
#     limit: int = Query(100, ge=1, le=1000),
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
#     payments = []
#     async for payment in db.payments.find().skip(skip).limit(limit):
#         payment["id"] = str(payment["_id"])
#         payments.append(PaymentResponse(**payment))
#     return payments

from fastapi import APIRouter
from app.database.mongodb import get_database
from app.models.plan import Plan, Payment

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

# --- PAYMENTS (THANH TOÁN) ---
@router.get("/payments")
async def get_payments():
    db = get_database()
    payments = []
    # Lấy danh sách mới nhất
    async for pay in db.payments.find().sort("date", -1):
        pay["id"] = str(pay["_id"])
        if "_id" in pay: del pay["_id"]
        payments.append(pay)
    return payments

# API giả lập tạo thanh toán (để bạn có dữ liệu test)
@router.post("/payments")
async def create_payment(payment: Payment):
    db = get_database()
    new_pay = payment.dict()
    result = await db.payments.insert_one(new_pay)
    return {"id": str(result.inserted_id), "message": "Payment recorded"}