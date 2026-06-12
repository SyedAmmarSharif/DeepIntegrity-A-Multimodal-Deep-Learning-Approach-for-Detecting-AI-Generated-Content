"""
auth.py — DeepIntegrity
--------------------------
Real authentication:
  • Passwords hashed with bcrypt (passlib)
  • JWT tokens (python-jose)
  • Users stored in MongoDB 'users' collection
    with local JSON fallback (deepintegrity_users.json)
    so it works even on university networks
"""

import os, json, uuid
from datetime import datetime, timedelta
from typing import Optional

import bcrypt as _bcrypt
from jose import JWTError, jwt
from fastapi import HTTPException, Header
from dotenv import load_dotenv

load_dotenv()

# ── Config ────────────────────────────────────────────────────────────
JWT_SECRET       = os.getenv("JWT_SECRET", "change_this_secret")
JWT_ALGORITHM    = os.getenv("JWT_ALGORITHM", "HS256")
JWT_EXPIRE_HOURS = int(os.getenv("JWT_EXPIRE_HOURS", 72))



# ── Local fallback file ───────────────────────────────────────────────
USERS_FILE = os.path.join(os.path.dirname(__file__), "deepintegrity_users.json")


# ── User storage helpers ──────────────────────────────────────────────
def _load_users() -> list:
    if not os.path.exists(USERS_FILE):
        return []
    try:
        with open(USERS_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []


def _save_users(users: list):
    with open(USERS_FILE, "w", encoding="utf-8") as f:
        json.dump(users, f, ensure_ascii=False, indent=2, default=str)


def _get_users_collection():
    """Return MongoDB users collection if Atlas is available, else None."""
    try:
        from database import db, _USE_LOCAL
        if not _USE_LOCAL and db is not None:
            return db["users"]
    except Exception:
        pass
    return None


# ── User lookup ───────────────────────────────────────────────────────
def find_user_by_email(email: str) -> Optional[dict]:
    email = email.lower().strip()

    col = _get_users_collection()
    if col is not None:
        try:
            user = col.find_one({"email": email})
            if user:
                user["_id"] = str(user["_id"])
                return user
        except Exception:
            pass

    # Local fallback
    for u in _load_users():
        if u.get("email") == email:
            return u
    return None


def find_user_by_id(user_id: str) -> Optional[dict]:
    col = _get_users_collection()
    if col is not None:
        try:
            from bson import ObjectId
            user = col.find_one({"_id": ObjectId(user_id)})
            if user:
                user["_id"] = str(user["_id"])
                return user
        except Exception:
            pass

    for u in _load_users():
        if u.get("_id") == user_id:
            return u
    return None


# ── Register ──────────────────────────────────────────────────────────
def register_user(name: str, email: str, password: str) -> dict:
    email = email.lower().strip()
    name  = name.strip()

    if len(password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters.")

    if find_user_by_email(email):
        raise HTTPException(status_code=409, detail="An account with this email already exists.")

    hashed = _bcrypt.hashpw(password.encode('utf-8'), _bcrypt.gensalt()).decode('utf-8')
    user   = {
        "_id"        : str(uuid.uuid4()),
        "name"       : name,
        "email"      : email,
        "password"   : hashed,
        "created_at" : datetime.utcnow().isoformat(),
    }

    # Try Atlas first
    col = _get_users_collection()
    if col is not None:
        try:
            from bson import ObjectId
            doc = dict(user)
            doc["created_at"] = datetime.utcnow()
            result = col.insert_one(doc)
            user["_id"] = str(result.inserted_id)
        except Exception as e:
            print(f"⚠️  Atlas user write failed ({e}), saving locally.")
            users = _load_users()
            users.append(user)
            _save_users(users)
    else:
        users = _load_users()
        users.append(user)
        _save_users(users)

    return _safe_user(user)


# ── Login ─────────────────────────────────────────────────────────────
def login_user(email: str, password: str) -> dict:
    user = find_user_by_email(email)

    if not user:
        raise HTTPException(status_code=401, detail="No account found with this email.")

    if not _bcrypt.checkpw(password.encode('utf-8'), user["password"].encode('utf-8')):
        raise HTTPException(status_code=401, detail="Incorrect password.")

    return _safe_user(user)


# ── JWT ───────────────────────────────────────────────────────────────
def create_token(user_id: str, email: str, name: str) -> str:
    payload = {
        "sub"   : user_id,
        "email" : email,
        "name"  : name,
        "exp"   : datetime.utcnow() + timedelta(hours=JWT_EXPIRE_HOURS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def decode_token(token: str) -> dict:
    try:
        return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid or expired token. Please sign in again.")


def get_current_user(authorization: str = Header(None)) -> dict:
    """
    FastAPI dependency — extracts and validates JWT from
    Authorization: Bearer <token> header.
    """
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated.")
    token   = authorization.split(" ", 1)[1]
    payload = decode_token(token)
    return {
        "id"    : payload["sub"],
        "email" : payload["email"],
        "name"  : payload["name"],
    }


def get_optional_user(authorization: str = Header(None)) -> Optional[dict]:
    """Same as get_current_user but returns None instead of raising for guests."""
    if not authorization or not authorization.startswith("Bearer "):
        return None
    try:
        token   = authorization.split(" ", 1)[1]
        payload = decode_token(token)
        return {"id": payload["sub"], "email": payload["email"], "name": payload["name"]}
    except Exception:
        return None


# ── Helpers ───────────────────────────────────────────────────────────
def _safe_user(user: dict) -> dict:
    """Return user dict without the password hash."""
    return {k: v for k, v in user.items() if k != "password"}
