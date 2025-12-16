# from fastapi import APIRouter, Depends, HTTPException, Query
# from app.database.mongodb import get_database
# from app.models.server import Server, ServerResponse, ServerUpdate
# from app.routes.auth import get_current_user
# from bson import ObjectId
# from typing import List

# router = APIRouter(prefix="/servers", tags=["servers"])

# @router.get("/", response_model=List[ServerResponse])
# async def get_servers(
#     skip: int = Query(0, ge=0),
#     limit: int = Query(100, ge=1, le=1000),
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
#     servers = []
#     async for server in db.servers.find().skip(skip).limit(limit):
#         server["id"] = str(server["_id"])
#         servers.append(ServerResponse(**server))
#     return servers

# @router.post("/", response_model=ServerResponse)
# async def create_server(
#     server: Server,
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
    
#     server_dict = server.dict()
#     result = await db.servers.insert_one(server_dict)
#     server_dict["id"] = str(result.inserted_id)
    
#     return ServerResponse(**server_dict)

# @router.get("/{server_id}", response_model=ServerResponse)
# async def get_server(
#     server_id: str,
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
    
#     if not ObjectId.is_valid(server_id):
#         raise HTTPException(status_code=400, detail="Invalid server ID")
    
#     server = await db.servers.find_one({"_id": ObjectId(server_id)})
#     if not server:
#         raise HTTPException(status_code=404, detail="Server not found")
    
#     server["id"] = str(server["_id"])
#     return ServerResponse(**server)

# @router.put("/{server_id}", response_model=ServerResponse)
# async def update_server(
#     server_id: str,
#     server_update: ServerUpdate,
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
    
#     if not ObjectId.is_valid(server_id):
#         raise HTTPException(status_code=400, detail="Invalid server ID")
    
#     update_data = {k: v for k, v in server_update.dict().items() if v is not None}
    
#     if not update_data:
#         raise HTTPException(status_code=400, detail="No data to update")
    
#     result = await db.servers.update_one(
#         {"_id": ObjectId(server_id)},
#         {"$set": update_data}
#     )
    
#     if result.matched_count == 0:
#         raise HTTPException(status_code=404, detail="Server not found")
    
#     updated_server = await db.servers.find_one({"_id": ObjectId(server_id)})
#     updated_server["id"] = str(updated_server["_id"])
    
#     return ServerResponse(**updated_server)

# @router.delete("/{server_id}")
# async def delete_server(
#     server_id: str,
#     current_user: dict = Depends(get_current_user)
# ):
#     db = get_database()
    
#     if not ObjectId.is_valid(server_id):
#         raise HTTPException(status_code=400, detail="Invalid server ID")
    
#     result = await db.servers.delete_one({"_id": ObjectId(server_id)})
    
#     if result.deleted_count == 0:
#         raise HTTPException(status_code=404, detail="Server not found")
    
#     return {"message": "Server deleted successfully"}

from fastapi import APIRouter
from app.database.mongodb import get_database
from app.models.server import Server

router = APIRouter()

# 👇 Sửa "/" thành "" để tránh redirect
@router.get("")
async def get_servers():
    db = get_database()
    servers = []
    async for s in db.servers.find():
        s["id"] = str(s["_id"])
        if "_id" in s: del s["_id"]
        servers.append(s)
    return servers

@router.post("")
async def create_server(server: Server):
    db = get_database()
    new_server = server.dict()
    result = await db.servers.insert_one(new_server)
    return {"id": str(result.inserted_id), "message": "Server created"}