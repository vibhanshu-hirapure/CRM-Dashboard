from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from bson import ObjectId
from datetime import datetime
from typing import Optional
import jwt


import os


FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")







from database import users_collection, leads_collection
from auth import hash_password, verify_password, create_access_token, SECRET_KEY, ALGORITHM

app = FastAPI(title="NexusCRM Backend API")

# React Vite Frontend (localhost:5173) ko allow karne ke liye CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL,"http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Pydantic Models ---
class UserSignup(BaseModel):
    name: str
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class LeadCreate(BaseModel):
    name: str
    company: str = "Individual"
    phone: str
    dealValue: float
    priority: str = "Warm"
    followUpDate: Optional[str] = ""

class LeadUpdate(BaseModel):
    status: Optional[str] = None
    priority: Optional[str] = None
    followUpDate: Optional[str] = None

class NoteCreate(BaseModel):
    text: str

# --- Helper: JWT Token Verify Karna ---
def get_current_user_email(authorization: str = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid or missing token")
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload.get("email")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Token expired or invalid")

# --- 1. AUTH ROUTES ---
@app.post("/api/auth/signup")
async def signup(user: UserSignup):
    if await users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email pehle se registered hai")

    await users_collection.insert_one({
        "name": user.name,
        "email": user.email,
        "password": hash_password(user.password),
        "created_at": datetime.utcnow()
    })
    token = create_access_token({"email": user.email, "name": user.name})
    return {"token": token, "user": {"name": user.name, "email": user.email}}

@app.post("/api/auth/login")
async def login(user: UserLogin):
    db_user = await users_collection.find_one({"email": user.email})
    if not db_user or not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Galat email ya password")

    token = create_access_token({"email": db_user["email"], "name": db_user["name"]})
    return {"token": token, "user": {"name": db_user["name"], "email": db_user["email"]}}

# --- 2. LEADS CRUD ROUTES ---
@app.get("/api/leads")
async def get_leads(authorization: str = Header(None)):
    user_email = get_current_user_email(authorization)
    leads = []
    cursor = leads_collection.find({"owner_email": user_email}).sort("_id", -1)
    async for doc in cursor:
        leads.append({
            "id": str(doc["_id"]),
            "name": doc["name"],
            "company": doc.get("company", "Individual"),
            "phone": doc["phone"],
            "dealValue": doc["dealValue"],
            "status": doc.get("status", "New"),
            "priority": doc.get("priority", "Warm"),
            "followUpDate": doc.get("followUpDate", ""),
            "lastContact": doc.get("lastContact", "Abhi"),
            "notes": doc.get("notes", [])
        })
    return leads

@app.post("/api/leads")
async def create_lead(lead: LeadCreate, authorization: str = Header(None)):
    user_email = get_current_user_email(authorization)
    now_str = datetime.now().strftime("Aaj, %I:%M %p")

    new_doc = {
        "owner_email": user_email,
        "name": lead.name,
        "company": lead.company or "Individual",
        "phone": lead.phone,
        "dealValue": lead.dealValue,
        "status": "New",
        "priority": lead.priority,
        "followUpDate": lead.followUpDate or "",
        "lastContact": now_str,
        "notes": []
    }
    result = await leads_collection.insert_one(new_doc)
    new_doc["id"] = str(result.inserted_id)
    new_doc.pop("_id", None)
    new_doc.pop("owner_email", None)
    return new_doc

@app.patch("/api/leads/{lead_id}")
async def update_lead(lead_id: str, data: LeadUpdate, authorization: str = Header(None)):
    user_email = get_current_user_email(authorization)
    now_str = datetime.now().strftime("Aaj, %I:%M %p")

    update_fields = {"lastContact": now_str}
    if data.status is not None:
        update_fields["status"] = data.status
    if data.priority is not None:
        update_fields["priority"] = data.priority
    if data.followUpDate is not None:
        update_fields["followUpDate"] = data.followUpDate

    result = await leads_collection.update_one(
        {"_id": ObjectId(lead_id), "owner_email": user_email},
        {"$set": update_fields}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Lead nahi mili")
    return {"message": "Updated", "lastContact": now_str}

@app.post("/api/leads/{lead_id}/notes")
async def add_note(lead_id: str, note: NoteCreate, authorization: str = Header(None)):
    user_email = get_current_user_email(authorization)
    now_str = datetime.now().strftime("Aaj, %I:%M %p")
    new_note = {"text": note.text, "time": now_str}

    result = await leads_collection.update_one(
        {"_id": ObjectId(lead_id), "owner_email": user_email},
        {
            "$push": {"notes": {"$each": [new_note], "$position": 0}},
            "$set": {"lastContact": f"Note ({now_str})"}
        }
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Lead nahi mili")
    return new_note

@app.delete("/api/leads/{lead_id}")
async def delete_lead(lead_id: str, authorization: str = Header(None)):
    user_email = get_current_user_email(authorization)
    result = await leads_collection.delete_one({"_id": ObjectId(lead_id), "owner_email": user_email})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lead nahi mili")
    return {"message": "Lead deleted"}