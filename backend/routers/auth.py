from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
import hashlib
import uuid

router = APIRouter(tags=["auth"])

# 프로토타입용 인메모리 사용자 저장소
USERS: dict[str, dict] = {}


class SignupRequest(BaseModel):
    name: str
    email: str
    password: str
    phone: Optional[str] = ""
    region: Optional[str] = ""


class LoginRequest(BaseModel):
    email: str
    password: str


def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()


@router.post("/auth/signup")
def signup(req: SignupRequest):
    if req.email in USERS:
        raise HTTPException(status_code=400, detail="이미 가입된 이메일입니다")

    user_id = str(uuid.uuid4())[:8]
    USERS[req.email] = {
        "id": user_id,
        "name": req.name,
        "email": req.email,
        "password": hash_password(req.password),
        "phone": req.phone,
        "region": req.region,
        "point": 1000,  # 신규 가입 포인트
    }
    return {"id": user_id, "name": req.name, "message": "회원가입 완료"}


@router.post("/auth/login")
def login(req: LoginRequest):
    user = USERS.get(req.email)
    if not user or user["password"] != hash_password(req.password):
        raise HTTPException(status_code=401, detail="이메일 또는 비밀번호가 일치하지 않습니다")

    token = str(uuid.uuid4())
    return {
        "token": token,
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "region": user["region"],
            "point": user["point"],
        },
    }
