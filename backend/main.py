# from fastapi import FastAPI, HTTPException, Header
# from fastapi.middleware.cors import CORSMiddleware
# from pydantic import BaseModel, EmailStr
# from bson import ObjectId
# from datetime import datetime
# from typing import Optional
# import jwt


# import os


# FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")


# from database import users_collection, leads_collection
# from auth import hash_password, verify_password, create_access_token, SECRET_KEY, ALGORITHM

# app = FastAPI(title="NexusCRM Backend API")

# # React Vite Frontend (localhost:5173) ko allow karne ke liye CORS
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=[FRONTEND_URL,"http://localhost:5173", "http://127.0.0.1:5173"],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # --- Pydantic Models ---
# class UserSignup(BaseModel):
#     name: str
#     email: EmailStr
#     password: str

# class UserLogin(BaseModel):
#     email: EmailStr
#     password: str

# class LeadCreate(BaseModel):
#     name: str
#     company: str = "Individual"
#     phone: str
#     dealValue: float
#     priority: str = "Warm"
#     followUpDate: Optional[str] = ""

# class LeadUpdate(BaseModel):
#     status: Optional[str] = None
#     priority: Optional[str] = None
#     followUpDate: Optional[str] = None

# class NoteCreate(BaseModel):
#     text: str

# # --- Helper: JWT Token Verify Karna ---
# def get_current_user_email(authorization: str = Header(None)):
#     if not authorization or not authorization.startswith("Bearer "):
#         raise HTTPException(status_code=401, detail="Invalid or missing token")
#     token = authorization.split(" ")[1]
#     try:
#         payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
#         return payload.get("email")
#     except jwt.PyJWTError:
#         raise HTTPException(status_code=401, detail="Token expired or invalid")

# # --- 1. AUTH ROUTES ---
# @app.post("/api/auth/signup")
# async def signup(user: UserSignup):
#     if await users_collection.find_one({"email": user.email}):
#         raise HTTPException(status_code=400, detail="Email pehle se registered hai")

#     await users_collection.insert_one({
#         "name": user.name,
#         "email": user.email,
#         "password": hash_password(user.password),
#         "created_at": datetime.utcnow()
#     })
#     token = create_access_token({"email": user.email, "name": user.name})
#     return {"token": token, "user": {"name": user.name, "email": user.email}}

# @app.post("/api/auth/login")
# async def login(user: UserLogin):
#     db_user = await users_collection.find_one({"email": user.email})
#     if not db_user or not verify_password(user.password, db_user["password"]):
#         raise HTTPException(status_code=401, detail="Galat email ya password")

#     token = create_access_token({"email": db_user["email"], "name": db_user["name"]})
#     return {"token": token, "user": {"name": db_user["name"], "email": db_user["email"]}}

# # --- 2. LEADS CRUD ROUTES ---
# @app.get("/api/leads")
# async def get_leads(authorization: str = Header(None)):
#     user_email = get_current_user_email(authorization)
#     leads = []
#     cursor = leads_collection.find({"owner_email": user_email}).sort("_id", -1)
#     async for doc in cursor:
#         leads.append({
#             "id": str(doc["_id"]),
#             "name": doc["name"],
#             "company": doc.get("company", "Individual"),
#             "phone": doc["phone"],
#             "dealValue": doc["dealValue"],
#             "status": doc.get("status", "New"),
#             "priority": doc.get("priority", "Warm"),
#             "followUpDate": doc.get("followUpDate", ""),
#             "lastContact": doc.get("lastContact", "Abhi"),
#             "notes": doc.get("notes", [])
#         })
#     return leads

# @app.post("/api/leads")
# async def create_lead(lead: LeadCreate, authorization: str = Header(None)):
#     user_email = get_current_user_email(authorization)
#     now_str = datetime.now().strftime("Aaj, %I:%M %p")

#     new_doc = {
#         "owner_email": user_email,
#         "name": lead.name,
#         "company": lead.company or "Individual",
#         "phone": lead.phone,
#         "dealValue": lead.dealValue,
#         "status": "New",
#         "priority": lead.priority,
#         "followUpDate": lead.followUpDate or "",
#         "lastContact": now_str,
#         "notes": []
#     }
#     result = await leads_collection.insert_one(new_doc)
#     new_doc["id"] = str(result.inserted_id)
#     new_doc.pop("_id", None)
#     new_doc.pop("owner_email", None)
#     return new_doc

# @app.patch("/api/leads/{lead_id}")
# async def update_lead(lead_id: str, data: LeadUpdate, authorization: str = Header(None)):
#     user_email = get_current_user_email(authorization)
#     now_str = datetime.now().strftime("Aaj, %I:%M %p")

#     update_fields = {"lastContact": now_str}
#     if data.status is not None:
#         update_fields["status"] = data.status
#     if data.priority is not None:
#         update_fields["priority"] = data.priority
#     if data.followUpDate is not None:
#         update_fields["followUpDate"] = data.followUpDate

#     result = await leads_collection.update_one(
#         {"_id": ObjectId(lead_id), "owner_email": user_email},
#         {"$set": update_fields}
#     )
#     if result.matched_count == 0:
#         raise HTTPException(status_code=404, detail="Lead nahi mili")
#     return {"message": "Updated", "lastContact": now_str}

# @app.post("/api/leads/{lead_id}/notes")
# async def add_note(lead_id: str, note: NoteCreate, authorization: str = Header(None)):
#     user_email = get_current_user_email(authorization)
#     now_str = datetime.now().strftime("Aaj, %I:%M %p")
#     new_note = {"text": note.text, "time": now_str}

#     result = await leads_collection.update_one(
#         {"_id": ObjectId(lead_id), "owner_email": user_email},
#         {
#             "$push": {"notes": {"$each": [new_note], "$position": 0}},
#             "$set": {"lastContact": f"Note ({now_str})"}
#         }
#     )
#     if result.matched_count == 0:
#         raise HTTPException(status_code=404, detail="Lead nahi mili")
#     return new_note

# @app.delete("/api/leads/{lead_id}")
# async def delete_lead(lead_id: str, authorization: str = Header(None)):
#     user_email = get_current_user_email(authorization)
#     result = await leads_collection.delete_one({"_id": ObjectId(lead_id), "owner_email": user_email})
#     if result.deleted_count == 0:
#         raise HTTPException(status_code=404, detail="Lead nahi mili")
#     return {"message": "Lead deleted"}


from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from pydantic import BaseModel, EmailStr
from bson import ObjectId
from datetime import datetime
from typing import Optional
from urllib.parse import urlencode
import jwt
import os
import httpx

from database import users_collection, leads_collection
from auth import hash_password, verify_password, create_access_token, SECRET_KEY, ALGORITHM

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173").rstrip("/")
BACKEND_URL = os.getenv("BACKEND_URL", "http://127.0.0.1:8000").rstrip("/")

GOOGLE_CLIENT_ID = os.getenv("GOOGLE_CLIENT_ID", "")
GOOGLE_CLIENT_SECRET = os.getenv("GOOGLE_CLIENT_SECRET", "")
GITHUB_CLIENT_ID = os.getenv("GITHUB_CLIENT_ID", "")
GITHUB_CLIENT_SECRET = os.getenv("GITHUB_CLIENT_SECRET", "")

app = FastAPI(title="NexusCRM Backend API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL, "http://localhost:5173", "http://127.0.0.1:5173"],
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

# --- Helpers ---
def get_current_user_email(authorization: str = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Invalid or missing token")
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload.get("email")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Token expired or invalid")

async def finish_oauth_login(name: str, email: str, provider: str):
    db_user = await users_collection.find_one({"email": email})
    if not db_user:
        await users_collection.insert_one({
            "name": name,
            "email": email,
            "password": None,
            "provider": provider,
            "created_at": datetime.utcnow()
        })
    else:
        name = db_user.get("name", name)

    token = create_access_token({"email": email, "name": name})
    params = urlencode({"token": token, "name": name, "email": email})
    return RedirectResponse(url=f"{FRONTEND_URL}/?{params}")

# --- 1. AUTH ROUTES ---
@app.post("/api/auth/signup")
async def signup(user: UserSignup):
    if await users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email pehle se registered hai")

    await users_collection.insert_one({
        "name": user.name,
        "email": user.email,
        "password": hash_password(user.password),
        "provider": "local",
        "created_at": datetime.utcnow()
    })
    token = create_access_token({"email": user.email, "name": user.name})
    return {"token": token, "user": {"name": user.name, "email": user.email}}

@app.post("/api/auth/login")
async def login(user: UserLogin):
    db_user = await users_collection.find_one({"email": user.email})
    if not db_user or not db_user.get("password") or not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Galat email ya password")

    token = create_access_token({"email": db_user["email"], "name": db_user["name"]})
    return {"token": token, "user": {"name": db_user["name"], "email": db_user["email"]}}

# --- GOOGLE OAUTH ROUTES ---
@app.get("/api/auth/google")
async def google_login():
    redirect_uri = f"{BACKEND_URL}/api/auth/google/callback"
    params = urlencode({
        "client_id": GOOGLE_CLIENT_ID,
        "redirect_uri": redirect_uri,
        "response_type": "code",
        "scope": "openid email profile",
        "prompt": "select_account",
    })
    return RedirectResponse(url=f"https://accounts.google.com/o/oauth2/v2/auth?{params}")

@app.get("/api/auth/google/callback")
async def google_callback(code: str = None, error: str = None):
    if error or not code:
        return RedirectResponse(url=f"{FRONTEND_URL}/?error=google_auth_failed")

    redirect_uri = f"{BACKEND_URL}/api/auth/google/callback"
    async with httpx.AsyncClient() as client:
        token_res = await client.post(
            "https://oauth2.googleapis.com/token",
            data={
                "code": code,
                "client_id": GOOGLE_CLIENT_ID,
                "client_secret": GOOGLE_CLIENT_SECRET,
                "redirect_uri": redirect_uri,
                "grant_type": "authorization_code",
            },
        )
        token_data = token_res.json()
        access_token = token_data.get("access_token")
        if not access_token:
            return RedirectResponse(url=f"{FRONTEND_URL}/?error=google_token_failed")

        user_res = await client.get(
            "https://www.googleapis.com/oauth2/v2/userinfo",
            headers={"Authorization": f"Bearer {access_token}"},
        )
        user_info = user_res.json()

    email = user_info.get("email")
    name = user_info.get("name") or email.split("@")[0]
    if not email:
        return RedirectResponse(url=f"{FRONTEND_URL}/?error=google_email_missing")

    return await finish_oauth_login(name, email, "google")

# --- GITHUB OAUTH ROUTES ---
@app.get("/api/auth/github")
async def github_login():
    redirect_uri = f"{BACKEND_URL}/api/auth/github/callback"
    params = urlencode({
        "client_id": GITHUB_CLIENT_ID,
        "redirect_uri": redirect_uri,
        "scope": "read:user user:email",
    })
    return RedirectResponse(url=f"https://github.com/login/oauth/authorize?{params}")

@app.get("/api/auth/github/callback")
async def github_callback(code: str = None, error: str = None):
    if error or not code:
        return RedirectResponse(url=f"{FRONTEND_URL}/?error=github_auth_failed")

    redirect_uri = f"{BACKEND_URL}/api/auth/github/callback"
    async with httpx.AsyncClient() as client:
        token_res = await client.post(
            "https://github.com/login/oauth/access_token",
            data={
                "client_id": GITHUB_CLIENT_ID,
                "client_secret": GITHUB_CLIENT_SECRET,
                "code": code,
                "redirect_uri": redirect_uri,
            },
            headers={"Accept": "application/json"},
        )
        access_token = token_res.json().get("access_token")
        if not access_token:
            return RedirectResponse(url=f"{FRONTEND_URL}/?error=github_token_failed")

        headers = {"Authorization": f"Bearer {access_token}", "Accept": "application/json"}
        user_res = await client.get("https://api.github.com/user", headers=headers)
        user_info = user_res.json()

        email = user_info.get("email")
        if not email:
            emails_res = await client.get("https://api.github.com/user/emails", headers=headers)
            emails = emails_res.json()
            if isinstance(emails, list):
                primary = next((e["email"] for e in emails if e.get("primary") and e.get("verified")), None)
                email = primary or (emails[0]["email"] if emails else None)

    if not email:
        return RedirectResponse(url=f"{FRONTEND_URL}/?error=github_email_missing")

    name = user_info.get("name") or user_info.get("login") or email.split("@")[0]
    return await finish_oauth_login(name, email, "github")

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