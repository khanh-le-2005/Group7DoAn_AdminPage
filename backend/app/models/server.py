# from datetime import datetime
# from typing import Optional
# from pydantic import BaseModel

# class Server(BaseModel):
#     name: str
#     ip_address: str
#     status: str = "active"  # active, maintenance, offline
#     type: str  # web, database, application, etc.
#     location: Optional[str] = None
#     cpu: Optional[str] = None
#     memory: Optional[str] = None
#     storage: Optional[str] = None
#     created_at: datetime = datetime.utcnow()
#     updated_at: datetime = datetime.utcnow()

# class ServerResponse(Server):
#     id: str

# class ServerUpdate(BaseModel):
#     name: Optional[str] = None
#     ip_address: Optional[str] = None
#     status: Optional[str] = None
#     type: Optional[str] = None
#     location: Optional[str] = None
#     cpu: Optional[str] = None
#     memory: Optional[str] = None
#     storage: Optional[str] = None
#     updated_at: datetime = datetime.utcnow()

from pydantic import BaseModel
from typing import Optional

class Server(BaseModel):
    name: str
    ip: str
    status: str = "online"  # online, offline, maintenance
    cpuUsage: int = 0
    memoryUsage: int = 0
    location: str