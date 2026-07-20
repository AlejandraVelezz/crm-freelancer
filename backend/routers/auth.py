from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from database import get_db
from models import Usuario
from schemas import UsuarioRegistro, UsuarioLogin, Token

from security import (
    hash_password,
    verificar_password,
    crear_token
)

router = APIRouter(
    prefix="/auth",
    tags=["Autenticación"]
)


# ==========================================================
# REGISTRO
# ==========================================================

@router.post("/registro")
def registro(
    usuario: UsuarioRegistro,
    db: Session = Depends(get_db)
):

    existe = db.query(Usuario).filter(
        Usuario.email == usuario.email
    ).first()

    if existe:
        raise HTTPException(
            status_code=400,
            detail="El correo ya está registrado"
        )

    nuevo = Usuario(
        nombre=usuario.nombre,
        email=usuario.email,
        password=hash_password(usuario.password),
        tipo_usuario="Freelancer"
    )

    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)

    return {
        "mensaje": "Usuario registrado correctamente"
    }


# ==========================================================
# LOGIN PARA EL FRONTEND (JSON)
# ==========================================================

@router.post("/login", response_model=Token)
def login(
    datos: UsuarioLogin,
    db: Session = Depends(get_db)
):

    usuario = db.query(Usuario).filter(
        Usuario.email == datos.email
    ).first()

    if usuario is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales inválidas"
        )

    if not verificar_password(
        datos.password,
        usuario.password
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales inválidas"
        )

    access_token = crear_token({

        "sub": str(usuario.id),

        "id": usuario.id,

        "tipo_usuario": usuario.tipo_usuario

    })

    return {

        "access_token": access_token,

        "token_type": "bearer",

        "usuario": {

            "id": usuario.id,

            "nombre": usuario.nombre,

            "email": usuario.email,

            "tipo_usuario": usuario.tipo_usuario

        }

    }


# ==========================================================
# LOGIN PARA SWAGGER (OAuth2)
# ==========================================================

@router.post("/token", response_model=Token)
def token(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):

    usuario = db.query(Usuario).filter(
        Usuario.email == form_data.username
    ).first()

    if usuario is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales inválidas"
        )

    if not verificar_password(
        form_data.password,
        usuario.password
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Credenciales inválidas"
        )

    access_token = crear_token({

        "sub": str(usuario.id),

        "id": usuario.id,

        "tipo_usuario": usuario.tipo_usuario

    })

    return {

        "access_token": access_token,

        "token_type": "bearer",

        "usuario": {

            "id": usuario.id,

            "nombre": usuario.nombre,

            "email": usuario.email,

            "tipo_usuario": usuario.tipo_usuario

        }

    }