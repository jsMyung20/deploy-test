from fastapi import APIRouter
from app.services.ai_service import generate_reply

router = APIRouter()

@router.post("/message")
async def message(data: dict):
    user_msg = data.get("message", "")
    reply = generate_reply(user_msg)
    return {"reply": reply}