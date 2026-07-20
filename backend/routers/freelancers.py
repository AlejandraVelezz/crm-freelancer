from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime

from database import get_db
from models import Freelancer, Usuario
from schemas import (
    FreelancerCreate,
    FreelancerUpdate,
    FreelancerResponse
)
from security import hash_password
from dependencies import get_current_user

router = APIRouter(
    prefix="/freelancers",
    tags=["Freelancers"]
)

# ==========================================
# LISTAR
# ==========================================

@router.get("/", response_model=List[FreelancerResponse])
def obtener_freelancers(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    if usuario.tipo_usuario != "Administrador":
        raise HTTPException(
            status_code=403,
            detail="No autorizado."
        )

    return db.query(Freelancer).all()


# ==========================================
# CREAR
# ==========================================

@router.post("/", response_model=FreelancerResponse)
def crear_freelancer(
    freelancer: FreelancerCreate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    if usuario.tipo_usuario != "Administrador":
        raise HTTPException(
            status_code=403,
            detail="No autorizado."
        )

    existe = db.query(Usuario).filter(
        Usuario.email == freelancer.email
    ).first()

    if existe:
        raise HTTPException(
            status_code=400,
            detail="Ya existe un usuario con ese correo."
        )

    nuevo_usuario = Usuario(
        tipo_usuario="Freelancer",
        nombre=freelancer.nombre,
        email=freelancer.email,
        password=hash_password(freelancer.password),
        fecha_registro=datetime.now()
    )

    db.add(nuevo_usuario)
    db.commit()
    db.refresh(nuevo_usuario)

    nuevo = Freelancer(
        nombre=freelancer.nombre,
        email=freelancer.email,
        telefono=freelancer.telefono,
        especialidad=freelancer.especialidad,
        experiencia=freelancer.experiencia,
        tarifa_hora=freelancer.tarifa_hora,
        estado=freelancer.estado,
        descripcion=freelancer.descripcion,
        portafolio=freelancer.portafolio,
        github=freelancer.github,
        linkedin=freelancer.linkedin,
        usuario_id=nuevo_usuario.id
    )

    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)

    return nuevo


# ==========================================
# OBTENER
# ==========================================

@router.get("/{freelancer_id}", response_model=FreelancerResponse)
def obtener_freelancer(
    freelancer_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    freelancer = db.query(Freelancer).filter(
        Freelancer.id == freelancer_id
    ).first()

    if freelancer is None:
        raise HTTPException(
            status_code=404,
            detail="Freelancer no encontrado."
        )

    return freelancer


# ==========================================
# ACTUALIZAR
# ==========================================

@router.put("/{freelancer_id}", response_model=FreelancerResponse)
def actualizar_freelancer(
    freelancer_id: int,
    freelancer: FreelancerUpdate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    existente = db.query(Freelancer).filter(
        Freelancer.id == freelancer_id
    ).first()

    if existente is None:
        raise HTTPException(
            status_code=404,
            detail="Freelancer no encontrado."
        )

    usuario_db = db.query(Usuario).filter(
        Usuario.id == existente.usuario_id
    ).first()

    existente.nombre = freelancer.nombre
    existente.email = freelancer.email
    existente.telefono = freelancer.telefono
    existente.especialidad = freelancer.especialidad
    existente.experiencia = freelancer.experiencia
    existente.tarifa_hora = freelancer.tarifa_hora
    existente.estado = freelancer.estado
    existente.descripcion = freelancer.descripcion
    existente.portafolio = freelancer.portafolio
    existente.github = freelancer.github
    existente.linkedin = freelancer.linkedin

    if usuario_db:
        usuario_db.nombre = freelancer.nombre
        usuario_db.email = freelancer.email

        if freelancer.password:
            usuario_db.password = hash_password(
                freelancer.password
            )

    db.commit()
    db.refresh(existente)

    return existente


# ==========================================
# ELIMINAR
# ==========================================

@router.delete("/{freelancer_id}")
def eliminar_freelancer(
    freelancer_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    freelancer = db.query(Freelancer).filter(
        Freelancer.id == freelancer_id
    ).first()

    if freelancer is None:
        raise HTTPException(
            status_code=404,
            detail="Freelancer no encontrado."
        )

    usuario_db = db.query(Usuario).filter(
        Usuario.id == freelancer.usuario_id
    ).first()

    db.delete(freelancer)

    if usuario_db:
        db.delete(usuario_db)

    db.commit()

    return {
        "mensaje": "Freelancer eliminado correctamente."
    }