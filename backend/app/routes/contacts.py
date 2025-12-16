from fastapi import APIRouter
from app.database.mongodb import get_database
from app.models.contact import Contact

router = APIRouter()

@router.get("")
async def get_contacts():
    db = get_database()
    contacts = []
    async for c in db.contacts.find().sort("created_at", -1):
        c["id"] = str(c["_id"])
        if "_id" in c: del c["_id"]
        contacts.append(c)
    return contacts

@router.post("")
async def create_contact(contact: Contact):
    db = get_database()
    new_contact = contact.dict()
    await db.contacts.insert_one(new_contact)
    return {"message": "Contact created"}