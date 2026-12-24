from fastapi import Request
from slowapi import Limiter
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from slowapi import _rate_limit_exceeded_handler
from fastapi import FastAPI, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pwdlib import PasswordHash
from pydantic import BaseModel, Field
from database import SessionLocal
from models import User
import os
from dotenv import load_dotenv
import jwt
from datetime import datetime, timedelta, timezone

security = HTTPBearer()
load_dotenv()
SECRET_KEY = os.getenv("JWT_SECRET_KEY")
ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "30")
)

if not SECRET_KEY:
    raise RuntimeError("JWT_SECRET_KEY is missing from .env")

app = FastAPI()

limiter = Limiter(key_func=get_remote_address)

app.state.limiter = limiter
app.add_exception_handler(
    RateLimitExceeded,
    _rate_limit_exceeded_handler
)
app.add_middleware(SlowAPIMiddleware)
password_hash = PasswordHash.recommended()
def create_access_token(user: User):
    expire = datetime.now(timezone.utc) + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    payload = {
        "sub": str(user.id),
        "role": user.role,
        "exp": expire
    }

    token = jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return token
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    token = credentials.credentials

    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        user_id = int(payload.get("sub"))

    except (jwt.InvalidTokenError, TypeError, ValueError):
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"}
        )

    db = SessionLocal()

    try:
        current_user = db.query(User).filter(
            User.id == user_id
        ).first()

        if not current_user:
            raise HTTPException(
                status_code=401,
                detail="User not found"
            )

        return current_user

    finally:
        db.close()


class UserRegister(BaseModel):
    username: str
    password: str = Field(min_length=12, max_length=128)

class UserLogin(BaseModel):
    username: str
    password: str

UserLogin.model_rebuild()    


@app.post("/login")
@limiter.limit("5/minute")
def login(request: Request, user: UserLogin):

    db = SessionLocal()

    try:
        existing_user = db.query(User).filter(
            User.username == user.username
        ).first()

        if not existing_user:
            raise HTTPException(
                status_code=401,
                detail="Invalid username or password"
            )

        password_valid = password_hash.verify(
            user.password,
            existing_user.hashed_password
        )

        if not password_valid:
            raise HTTPException(
                status_code=401,
                detail="Invalid username or password"
            )

        # Generate JWT after successful verification
        access_token = create_access_token(existing_user)

        return {
            "message": "Login successful",
            "access_token": access_token,
            "token_type": "bearer",  # nosec B105
        }

    finally:
        db.close()

def require_admin(
    current_user: User = Depends(get_current_user)
):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Access forbidden: Admin privileges required"
        )

    return current_user

@app.get("/admin/dashboard")
def admin_dashboard(
    current_user: User = Depends(require_admin)
):
    return {
        "message": "Welcome to the Admin Dashboard!",
        "username": current_user.username,
        "role": current_user.role
    }

@app.post("/register", status_code=201)
@limiter.limit("5/minute")
def register(request: Request, user: UserRegister):
    db = SessionLocal()

    try:
        # Check whether username already exists
        existing_user = db.query(User).filter(
            User.username == user.username
        ).first()

        if existing_user:
            raise HTTPException(
                status_code=409,
                detail="Username already exists"
            )

        # Generate Argon2 password hash
        hashed_password = password_hash.hash(user.password)

        # Create database user
        new_user = User(
            username=user.username,
            hashed_password=hashed_password,
            role="user"

        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return {
            "message": "User registered successfully",
            "user_id": new_user.id,
            "username": new_user.username
        }

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()

@app.get("/")
def home():
    return {"message": "Welcome to CyberIncident Hub!"}



@app.get("/incidents")
def get_incidents():
    return [
        {
            "id": 1,
            "title": "Ransomware Attack",
            "year": 2026,
            "severity": "High"
        },
        {
            "id": 2,
            "title": "Data Breach",
            "year": 2026,
            "severity": "Critical"
        },
        {
            "id": 3,
            "title": "Phishing Attack",
            "year": 2026,
            "severity": "Medium"
        }
    ]
