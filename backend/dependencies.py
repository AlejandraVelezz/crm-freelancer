from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordRequestForm

from database import get_db
from security import verificar_token
from models import Usuario

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/token")


def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
):

    print("=" * 50)
    print("TOKEN RECIBIDO:")
    print(token)

    payload = verificar_token(token)

    print("=" * 50)
    print("PAYLOAD:")
    print(payload)

    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token inválido"
        )

    print("=" * 50)
    print("SUB:")
    print(payload.get("sub"))

    usuario = db.query(Usuario).filter(
        Usuario.id == int(payload["sub"])
    ).first()

    print("=" * 50)
    print("USUARIO:")
    print(usuario)

    if usuario is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Usuario no encontrado"
        )

    return usuario