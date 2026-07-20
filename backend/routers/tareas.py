from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import (
    Tarea,
    Proyecto,
    Usuario
)

from schemas import (
    TareaCreate,
    TareaResponse
)

router = APIRouter(
    prefix="/tareas",
    tags=["Tareas"]
)


# ===============================
# LISTAR POR PROYECTO
# ===============================

@router.get(
    "/proyecto/{proyecto_id}",
    response_model=list[TareaResponse]
)
def listar_tareas(
    proyecto_id: int,
    db: Session = Depends(get_db)
):

    return db.query(Tarea).filter(
        Tarea.proyecto_id == proyecto_id
    ).all()


# ===============================
# CREAR
# ===============================

@router.post(
    "/",
    response_model=TareaResponse
)
def crear_tarea(
    tarea: TareaCreate,
    db: Session = Depends(get_db)
):

    proyecto = db.query(Proyecto).filter(
        Proyecto.id == tarea.proyecto_id
    ).first()

    if proyecto is None:

        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    usuario = db.query(Usuario).filter(
        Usuario.id == tarea.usuario_id
    ).first()

    if usuario is None:

        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado."
        )

    nueva = Tarea(**tarea.dict())

    db.add(nueva)

    db.commit()

    db.refresh(nueva)

    return nueva


# ===============================
# ACTUALIZAR
# ===============================

@router.put(
    "/{id}",
    response_model=TareaResponse
)
def actualizar_tarea(
    id: int,
    tarea: TareaCreate,
    db: Session = Depends(get_db)
):

    existente = db.query(Tarea).filter(
        Tarea.id == id
    ).first()

    if existente is None:

        raise HTTPException(
            status_code=404,
            detail="Tarea no encontrada."
        )

    proyecto = db.query(Proyecto).filter(
        Proyecto.id == tarea.proyecto_id
    ).first()

    if proyecto is None:

        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    usuario = db.query(Usuario).filter(
        Usuario.id == tarea.usuario_id
    ).first()

    if usuario is None:

        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado."
        )

    existente.titulo = tarea.titulo

    existente.descripcion = tarea.descripcion

    existente.estado = tarea.estado

    existente.usuario_id = tarea.usuario_id

    existente.proyecto_id = tarea.proyecto_id

    db.commit()

    db.refresh(existente)

    return existente


# ===============================
# ELIMINAR
# ===============================

@router.delete("/{id}")
def eliminar_tarea(
    id: int,
    db: Session = Depends(get_db)
):

    tarea = db.query(Tarea).filter(
        Tarea.id == id
    ).first()

    if tarea is None:

        raise HTTPException(
            status_code=404,
            detail="Tarea no encontrada."
        )

    db.delete(tarea)

    db.commit()

    return {

        "mensaje": "Tarea eliminada."

    }


# ==========================================
# CAMBIAR ESTADO
# ==========================================

@router.patch(
    "/{id}/estado",
    response_model=TareaResponse
)
def cambiar_estado(
    id: int,
    estado: str,
    db: Session = Depends(get_db)
):

    tarea = db.query(Tarea).filter(
        Tarea.id == id
    ).first()

    if tarea is None:

        raise HTTPException(
            status_code=404,
            detail="Tarea no encontrada."
        )

    tarea.estado = estado

    db.commit()

    db.refresh(tarea)

    return tarea