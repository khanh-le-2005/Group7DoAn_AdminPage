from fastapi import APIRouter, Depends, HTTPException, Query
from app.database.mongodb import get_database
from app.models.customer import Customer, CustomerResponse, CustomerUpdate
from app.routes.auth import get_current_user
from bson import ObjectId
from typing import List, Optional

router = APIRouter(prefix="/customers", tags=["customers"])

@router.get("/", response_model=List[CustomerResponse])
async def get_customers(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    current_user: dict = Depends(get_current_user)
):
    db = get_database()
    customers = []
    async for customer in db.customers.find().skip(skip).limit(limit):
        customer["id"] = str(customer["_id"])
        customers.append(CustomerResponse(**customer))
    return customers

@router.post("/", response_model=CustomerResponse)
async def create_customer(
    customer: Customer,
    current_user: dict = Depends(get_current_user)
):
    db = get_database()
    
    # Check if email already exists
    if await db.customers.find_one({"email": customer.email}):
        raise HTTPException(
            status_code=400,
            detail="Customer with this email already exists"
        )
    
    customer_dict = customer.dict()
    result = await db.customers.insert_one(customer_dict)
    customer_dict["id"] = str(result.inserted_id)
    
    return CustomerResponse(**customer_dict)

@router.get("/{customer_id}", response_model=CustomerResponse)
async def get_customer(
    customer_id: str,
    current_user: dict = Depends(get_current_user)
):
    db = get_database()
    
    if not ObjectId.is_valid(customer_id):
        raise HTTPException(status_code=400, detail="Invalid customer ID")
    
    customer = await db.customers.find_one({"_id": ObjectId(customer_id)})
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    customer["id"] = str(customer["_id"])
    return CustomerResponse(**customer)

@router.put("/{customer_id}", response_model=CustomerResponse)
async def update_customer(
    customer_id: str,
    customer_update: CustomerUpdate,
    current_user: dict = Depends(get_current_user)
):
    db = get_database()
    
    if not ObjectId.is_valid(customer_id):
        raise HTTPException(status_code=400, detail="Invalid customer ID")
    
    update_data = {k: v for k, v in customer_update.dict().items() if v is not None}
    
    if not update_data:
        raise HTTPException(status_code=400, detail="No data to update")
    
    result = await db.customers.update_one(
        {"_id": ObjectId(customer_id)},
        {"$set": update_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    updated_customer = await db.customers.find_one({"_id": ObjectId(customer_id)})
    updated_customer["id"] = str(updated_customer["_id"])
    
    return CustomerResponse(**updated_customer)

@router.delete("/{customer_id}")
async def delete_customer(
    customer_id: str,
    current_user: dict = Depends(get_current_user)
):
    db = get_database()
    
    if not ObjectId.is_valid(customer_id):
        raise HTTPException(status_code=400, detail="Invalid customer ID")
    
    result = await db.customers.delete_one({"_id": ObjectId(customer_id)})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    return {"message": "Customer deleted successfully"}