from datetime import datetime, timedelta, timezone
import jwt
from argon2 import PasswordHasher
from argon2.exceptions import VerifyMismatchError, VerificationError
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session
from app.core.config import settings
from app.db import get_db
from app.models import User

ph = PasswordHasher()
bearer = HTTPBearer(auto_error=False)


def hash_password(password: str) -> str:
    return ph.hash(password)


def verify_password(password: str, password_hash: str) -> bool:
    try:
        return ph.verify(password_hash, password)
    except (VerifyMismatchError, VerificationError):
        return False


def create_access_token(user: User) -> str:
    if len(settings.jwt_secret) < 32:
        raise RuntimeError("JWT_SECRET precisa ter pelo menos 32 caracteres")
    now = datetime.now(timezone.utc)
    payload = {
        "sub": user.id,
        "org": user.organization_id,
        "role": user.role,
        "iat": now,
        "exp": now + timedelta(minutes=settings.jwt_expire_minutes),
    }
    return jwt.encode(payload, settings.jwt_secret, algorithm="HS256")


def current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer),
    db: Session = Depends(get_db),
) -> User:
    if credentials is None or len(settings.jwt_secret) < 32:
        raise HTTPException(status_code=401, detail="Autenticação necessária")
    try:
        payload = jwt.decode(credentials.credentials, settings.jwt_secret, algorithms=["HS256"])
        user_id = payload.get("sub")
        organization_id = payload.get("org")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Sessão inválida ou expirada")

    if not isinstance(user_id, str) or not isinstance(organization_id, str):
        raise HTTPException(status_code=401, detail="Sessão inválida ou expirada")

    # The SQLAlchemy session listener applies this as a transaction-local
    # PostgreSQL setting before tenant-owned tables are queried.
    db.info["organization_id"] = organization_id
    user = db.query(User).filter(User.id == user_id, User.is_active.is_(True)).first()
    if user is None or user.organization_id != organization_id:
        raise HTTPException(status_code=401, detail="Usuário não autorizado")
    return user
