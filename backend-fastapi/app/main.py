# app/main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field
import os
from dotenv import load_dotenv
import httpx
import logging

from .database import database, engine, metadata
from .models import contact

# Load env variables
load_dotenv()

# Logging
logging.basicConfig(level=logging.INFO)

app = FastAPI(title="Contact → WhatsApp & DB")

# --- CORS ---
origins = os.getenv("CORS_ORIGINS", "http://localhost:3000,http://localhost:5173").split(",")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in origins if o.strip()],
    allow_credentials=True,
    allow_methods=["POST", "OPTIONS"],
    allow_headers=["*"],
)

# Create DB tables
metadata.create_all(engine)

# --- Schema ---
class Contact(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    email: EmailStr
    message: str = Field(min_length=1, max_length=2000)

def format_whatsapp_message(c: Contact) -> str:
    return (
        "📩 New Contact Form Submission\n\n"
        f"👤 Name: {c.name}\n"
        f"📧 Email: {c.email}\n"
        f"💬 Message: {c.message}"
    )

TWILIO_ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID")
TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN")
TWILIO_WHATSAPP_FROM = os.getenv("TWILIO_WHATSAPP_FROM", "whatsapp:+14155238886")
WHATSAPP_TO = os.getenv("WHATSAPP_TO")  # e.g. whatsapp:+91XXXXXXXXXX

async def send_whatsapp_via_twilio(body: str) -> dict:
    if not (TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN and TWILIO_WHATSAPP_FROM and WHATSAPP_TO):
        raise RuntimeError("Missing Twilio env vars. Check .env.")

    url = f"https://api.twilio.com/2010-04-01/Accounts/{TWILIO_ACCOUNT_SID}/Messages.json"
    data = {"From": TWILIO_WHATSAPP_FROM, "To": WHATSAPP_TO, "Body": body}

    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(url, data=data, auth=(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN))

    logging.info(f"Twilio response code: {resp.status_code}")
    logging.info(f"Twilio response body: {resp.text}")

    if resp.status_code not in (200, 201):
        return {"success": False, "status_code": resp.status_code, "error": resp.text}

    return {"success": True, "status_code": resp.status_code, "twilio_response": resp.json()}

@app.on_event("startup")
async def startup():
    await database.connect()

@app.on_event("shutdown")
async def shutdown():
    await database.disconnect()

@app.post("/send-contact/")
async def send_contact(contact_data: Contact):
    try:
        # Save to DB
        query = contact.insert().values(
            name=contact_data.name,
            email=contact_data.email,
            message=contact_data.message
        )
        await database.execute(query)
        logging.info("Contact saved in DB.")

        # Send WhatsApp
        body = format_whatsapp_message(contact_data)
        twilio_resp = await send_whatsapp_via_twilio(body)

        if not twilio_resp.get("success"):
            # Return Twilio error to frontend
            return {"status": "fail", "message": "Contact saved but WhatsApp failed", "twilio_error": twilio_resp}

        return {"status": "success", "message": "Contact saved and WhatsApp sent", "twilio_response": twilio_resp}

    except Exception as e:
        logging.error(f"Error in send_contact: {e}")
        raise HTTPException(status_code=500, detail=str(e))
