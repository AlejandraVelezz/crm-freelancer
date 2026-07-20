from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from dependencies import get_current_user

from models import (
    Usuario,
    Cliente,
    Proyecto
)

router = APIRouter(
    prefix="/dashboard/admin",
    tags=["Dashboard Administrador"]
)


@router.get("/")
def dashboard_admin(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    clientes = db.query(Cliente).count()

    proyectos = db.query(Proyecto).count()

    freelancers = db.query(Usuario).filter(
        Usuario.tipo_usuario == "Freelancer"
    ).count()

    solicitudes = db.query(Proyecto).filter(
        Proyecto.estado == "Solicitado"
    ).count()

    return {

        "clientes": clientes,

        "proyectos": proyectos,

        "freelancers": freelancers,

        "solicitudes": solicitudes

    }