import os

from datetime import (
    datetime,
    timedelta
)

from dotenv import load_dotenv

from jose import (
    JWTError,
    jwt
)

from passlib.context import CryptContext

from fastapi import (
    Depends,
    HTTPException,
    status
)

from fastapi.security import (
    HTTPAuthorizationCredentials,
    HTTPBearer
)

from sqlalchemy.orm import Session

from database import get_db

from models_db import User


# ==========================================
# LOAD ENVIRONMENT VARIABLES
# ==========================================

load_dotenv()


# ==========================================
# JWT CONFIGURATION
# ==========================================

SECRET_KEY = os.getenv(
    "JWT_SECRET_KEY"
)

ALGORITHM = os.getenv(
    "JWT_ALGORITHM",
    "HS256"
)

ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv(
        "ACCESS_TOKEN_EXPIRE_MINUTES",
        "1440"
    )
)


# ==========================================
# CHECK JWT SECRET KEY
# ==========================================

if not SECRET_KEY:

    raise ValueError(
        "JWT_SECRET_KEY is not set. "
        "Please check your backend/.env file."
    )


# ==========================================
# PASSWORD HASHING
# ==========================================

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


# ==========================================
# HTTP BEARER TOKEN
# ==========================================

security = HTTPBearer(
    auto_error=False
)


# ==========================================
# HASH PASSWORD
# ==========================================

def hash_password(
    password: str
):

    return pwd_context.hash(
        password
    )


# ==========================================
# VERIFY PASSWORD
# ==========================================

def verify_password(
    plain_password: str,
    hashed_password: str
):

    return pwd_context.verify(
        plain_password,
        hashed_password
    )


# ==========================================
# CREATE JWT TOKEN
# ==========================================

def create_access_token(
    user_id: int
):

    expire = (
        datetime.utcnow()
        + timedelta(
            minutes=(
                ACCESS_TOKEN_EXPIRE_MINUTES
            )
        )
    )

    payload = {

        "sub":
            str(user_id),

        "exp":
            expire
    }

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM
    )


# ==========================================
# GET OPTIONAL CURRENT USER
#
# Guest:
# No token
# Returns None
#
# Logged-in user:
# Valid token
# Returns User
# ==========================================

def get_optional_current_user(

    credentials: HTTPAuthorizationCredentials = Depends(
        security
    ),

    db: Session = Depends(
        get_db
    )
):

    if credentials is None:

        return None


    try:

        token = credentials.credentials


        payload = jwt.decode(

            token,

            SECRET_KEY,

            algorithms=[
                ALGORITHM
            ]
        )


        user_id = payload.get(
            "sub"
        )


        if user_id is None:

            return None


        user = (

            db.query(User)

            .filter(
                User.id == int(user_id)
            )

            .first()
        )


        return user


    except (
        JWTError,
        ValueError
    ):

        return None


# ==========================================
# GET REQUIRED CURRENT USER
#
# Used for protected endpoints
# ==========================================

def get_current_user(

    current_user: User = Depends(
        get_optional_current_user
    )
):

    if current_user is None:

        raise HTTPException(

            status_code=(
                status.HTTP_401_UNAUTHORIZED
            ),

            detail=(

                "Authentication required. "

                "Please log in to continue."
            )
        )


    return current_user