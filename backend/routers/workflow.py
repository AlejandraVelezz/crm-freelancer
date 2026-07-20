from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from dependencies import get_current_user

from models import (
    Proyecto,
    ProyectoTarea,
    Usuario
)

from services.workflow.workflow_service import WorkflowService

router = APIRouter(
    prefix="/workflow",
    tags=["Workflow"]
)

@router.get("/{proyecto_id}")
def obtener_workflow(
    proyecto_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    proyecto = (
        db.query(Proyecto)
        .filter(
            Proyecto.id == proyecto_id
        )
        .first()
    )

    if proyecto is None:

        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    workflow = WorkflowService(db)

    return workflow.obtener_workflow(
        proyecto_id
    )