from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import SessionLocal
from models import Proyecto
from services.ia_planificador import generar_plan, guardar_plan

router = APIRouter(
    prefix="/planificador",
    tags=["Planificador IA"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/generar/{proyecto_id}")
def generar_plan_ia(
    proyecto_id: int,
    db: Session = Depends(get_db)
):

    proyecto = db.query(Proyecto).filter(
        Proyecto.id == proyecto_id
    ).first()

    if not proyecto:
        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado"
        )

    # Generar plan con IA
    plan = generar_plan(proyecto)

    # Guardar en la base de datos
    guardar_plan(
        db,
        proyecto,
        plan
    )

    return {
        "mensaje": "Plan generado correctamente",
        "fases": len(plan["fases"])
    }