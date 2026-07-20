from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime
from pydantic import BaseModel, EmailStr

from database import get_db
from models import Cliente, Usuario
from schemas import ClienteCreate, ClienteResponse
from security import hash_password
from dependencies import get_current_user


class ClienteUpdate(BaseModel):
    nombre: str
    empresa: Optional[str] = None
    email: EmailStr
    telefono: Optional[str] = None
    password: Optional[str] = None


router = APIRouter(
    prefix="/clientes",
    tags=["Clientes"]
)


# ==========================================
# LISTAR CLIENTES
# ==========================================

@router.get("/", response_model=List[ClienteResponse])
def obtener_clientes(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    if usuario.tipo_usuario != "Administrador":
        raise HTTPException(
            status_code=403,
            detail="No autorizado."
        )

    return db.query(Cliente).all()


# ==========================================
# CREAR CLIENTE
# ==========================================

@router.post("/", response_model=ClienteResponse)
def crear_cliente(
    cliente: ClienteCreate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    if usuario.tipo_usuario != "Administrador":
        raise HTTPException(
            status_code=403,
            detail="No autorizado."
        )

    existe = db.query(Usuario).filter(
        Usuario.email == cliente.email
    ).first()

    if existe:
        raise HTTPException(
            status_code=400,
            detail="Ya existe un usuario con ese correo."
        )

    nuevo_usuario = Usuario(
        nombre=cliente.nombre,
        email=cliente.email,
        password=hash_password(cliente.password),
        tipo_usuario="Cliente",
        fecha_registro=datetime.now()
    )

    db.add(nuevo_usuario)
    db.commit()
    db.refresh(nuevo_usuario)

    nuevo_cliente = Cliente(
        nombre=cliente.nombre,
        empresa=cliente.empresa,
        email=cliente.email,
        telefono=cliente.telefono,
        usuario_id=nuevo_usuario.id
    )

    db.add(nuevo_cliente)
    db.commit()
    db.refresh(nuevo_cliente)

    return nuevo_cliente


# ==========================================
# OBTENER CLIENTE
# ==========================================

@router.get("/{cliente_id}", response_model=ClienteResponse)
def obtener_cliente(
    cliente_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    if usuario.tipo_usuario != "Administrador":
        raise HTTPException(
            status_code=403,
            detail="No autorizado."
        )

    cliente = db.query(Cliente).filter(
        Cliente.id == cliente_id
    ).first()

    if cliente is None:
        raise HTTPException(
            status_code=404,
            detail="Cliente no encontrado."
        )

    return cliente


# ==========================================
# ACTUALIZAR CLIENTE
# ==========================================

@router.put("/{cliente_id}", response_model=ClienteResponse)
def actualizar_cliente(
    cliente_id: int,
    cliente: ClienteUpdate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    print("\n========== ACTUALIZANDO CLIENTE ==========")
    print(cliente.model_dump())

    if usuario.tipo_usuario != "Administrador":
        raise HTTPException(
            status_code=403,
            detail="No autorizado."
        )

    existente = db.query(Cliente).filter(
        Cliente.id == cliente_id
    ).first()

    if existente is None:
        raise HTTPException(
            status_code=404,
            detail="Cliente no encontrado."
        )

    usuario_db = db.query(Usuario).filter(
        Usuario.id == existente.usuario_id
    ).first()

    print("ANTES:", existente.nombre)

    existente.nombre = cliente.nombre
    existente.empresa = cliente.empresa
    existente.email = cliente.email
    existente.telefono = cliente.telefono

    if usuario_db:
        usuario_db.nombre = cliente.nombre
        usuario_db.email = cliente.email

        if cliente.password:
            usuario_db.password = hash_password(cliente.password)

    db.commit()
    db.refresh(existente)

    print("DESPUÉS:", existente.nombre)

    return existente


# ==========================================
# ELIMINAR CLIENTE
# ==========================================

@router.delete("/{cliente_id}")
def eliminar_cliente(
    cliente_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    if usuario.tipo_usuario != "Administrador":
        raise HTTPException(
            status_code=403,
            detail="No autorizado."
        )

    cliente = db.query(Cliente).filter(
        Cliente.id == cliente_id
    ).first()

    if cliente is None:
        raise HTTPException(
            status_code=404,
            detail="Cliente no encontrado."
        )

    usuario_db = db.query(Usuario).filter(
        Usuario.id == cliente.usuario_id
    ).first()

    db.delete(cliente)

    if usuario_db:
        db.delete(usuario_db)

    db.commit()

    return {
        "mensaje": "Cliente eliminado correctamente."
    }