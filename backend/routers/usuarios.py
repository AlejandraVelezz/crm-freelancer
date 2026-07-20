from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Usuario
from schemas import UsuarioRegistro
from security import hash_password
from dependencies import get_current_user

router = APIRouter(
    prefix="/usuarios",
    tags=["Usuarios"]
)


# ==========================
# LISTAR USUARIOS
# ==========================
@router.get("/")
def listar_usuarios(
    db: Session = Depends(get_db),
    usuario_actual: Usuario = Depends(get_current_user)
):

    if usuario_actual.tipo_usuario != "Administrador":
        raise HTTPException(
            status_code=403,
            detail="No autorizado"
        )

    return db.query(Usuario).all()


# ==========================
# CREAR USUARIO
# ==========================
@router.post("/")
def crear_usuario(
    datos: UsuarioRegistro,
    db: Session = Depends(get_db),
    usuario_actual: Usuario = Depends(get_current_user)
):

    if usuario_actual.tipo_usuario != "Administrador":
        raise HTTPException(
            status_code=403,
            detail="No autorizado"
        )

    existe = db.query(Usuario).filter(
        Usuario.email == datos.email
    ).first()

    if existe:
        raise HTTPException(
            status_code=400,
            detail="Ese correo ya existe."
        )

    nuevo = Usuario(
        nombre=datos.nombre,
        email=datos.email,
        password=hash_password(datos.password),
        tipo_usuario=datos.tipo_usuario
    )

    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)

    return nuevo


# ==========================
# ACTUALIZAR USUARIO
# ==========================
@router.put("/{id}")
def actualizar_usuario(
    id: int,
    datos: UsuarioRegistro,
    db: Session = Depends(get_db),
    usuario_actual: Usuario = Depends(get_current_user)
):

    if usuario_actual.tipo_usuario != "Administrador":
        raise HTTPException(
            status_code=403,
            detail="No autorizado"
        )

    usuario = db.query(Usuario).filter(
        Usuario.id == id
    ).first()

    if usuario is None:
        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado"
        )

    usuario.nombre = datos.nombre
    usuario.email = datos.email
    usuario.tipo_usuario = datos.tipo_usuario

    if datos.password:
        usuario.password = hash_password(datos.password)

    db.commit()
    db.refresh(usuario)

    return usuario


# ==========================
# ELIMINAR USUARIO
# ==========================
@router.delete("/{id}")
def eliminar_usuario(
    id: int,
    db: Session = Depends(get_db),
    usuario_actual: Usuario = Depends(get_current_user)
):

    if usuario_actual.tipo_usuario != "Administrador":
        raise HTTPException(
            status_code=403,
            detail="No autorizado"
        )

    usuario = db.query(Usuario).filter(
        Usuario.id == id
    ).first()

    if usuario is None:
        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado"
        )

    db.delete(usuario)
    db.commit()

    return {
        "mensaje": "Usuario eliminado"
    }


# ==========================
# LISTAR FREELANCERS
# ==========================

@router.get("/freelancers")
def listar_freelancers(
    db: Session = Depends(get_db),
    usuario_actual: Usuario = Depends(get_current_user)
):

    return db.query(Usuario).filter(
        Usuario.tipo_usuario == "Freelancer"
    ).all()