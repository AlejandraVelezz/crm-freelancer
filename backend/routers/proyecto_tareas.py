from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import json

from services.workflow.workflow_service import WorkflowService

from database import get_db
from dependencies import get_current_user

from models import (
    Proyecto,
    ProyectoTarea,
    Usuario
)

from schemas import (
    ProyectoTareaResponse
)

router = APIRouter(
    prefix="/plan",
    tags=["Plan de Trabajo IA"]
)


# ==========================================================
# OBTENER PLAN DEL PROYECTO
# ==========================================================

@router.get(
    "/{proyecto_id}",
    response_model=list[ProyectoTareaResponse]
)
def obtener_plan(
    proyecto_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    proyecto = db.query(Proyecto).filter(
        Proyecto.id == proyecto_id
    ).first()

    if proyecto is None:
        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    tareas = (
        db.query(ProyectoTarea)
        .filter(
            ProyectoTarea.proyecto_id == proyecto_id
        )
        .order_by(
            ProyectoTarea.orden
        )
        .all()
    )

    # -----------------------------------------
    # Convertir JSON almacenado en texto
    # -----------------------------------------

    for tarea in tareas:

        try:
            tarea.dependencias = (
                json.loads(tarea.dependencias)
                if tarea.dependencias else []
            )
        except Exception:
            tarea.dependencias = []

        try:
            tarea.criterios_aceptacion = (
                json.loads(tarea.criterios_aceptacion)
                if tarea.criterios_aceptacion else []
            )
        except Exception:
            tarea.criterios_aceptacion = []

        try:
            tarea.entregables = (
                json.loads(tarea.entregables)
                if tarea.entregables else []
            )
        except Exception:
            tarea.entregables = []

    # -----------------------------------------
    # DEPURACIÓN
    # -----------------------------------------

    print("\n" + "=" * 100)
    print("PLAN DEL PROYECTO")
    print("=" * 100)

    for t in tareas:

        print(f"ID: {t.id}")

        print("DEPENDENCIAS:")
        print(t.dependencias)
        print(type(t.dependencias))

        print("CRITERIOS:")
        print(t.criterios_aceptacion)
        print(type(t.criterios_aceptacion))

        print("ENTREGABLES:")
        print(t.entregables)
        print(type(t.entregables))

        print("-" * 100)

    return tareas


# ==========================================================
# COMPLETAR TAREA
# ==========================================================

@router.patch("/{tarea_id}/completar")
def completar_tarea(
    tarea_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    tarea = (
        db.query(ProyectoTarea)
        .filter(
            ProyectoTarea.id == tarea_id
        )
        .first()
    )

    if tarea is None:

        raise HTTPException(
            status_code=404,
            detail="Tarea no encontrada."
        )

    workflow = WorkflowService(db)

    resultado = workflow.completar_tarea(
        tarea
    )

    return {

        "mensaje": "Tarea completada correctamente.",

        "progreso": resultado["proyecto"].progreso,

        "estado": resultado["proyecto"].estado,

        "siguiente_tarea": (
            resultado["siguiente_tarea"].titulo
            if resultado["siguiente_tarea"]
            else None
        ),

        "tareas_disponibles": [

            t.titulo

            for t in resultado["tareas_disponibles"]

        ],

        "notificaciones": resultado["notificaciones"]

    }