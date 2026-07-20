from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import get_db
from dependencies import get_current_user
from groq_client import client
from models import Cliente, Proyecto, Usuario

from services.ia.planner import IAPlanner
from services.proyecto_service import ProyectoService

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from dependencies import get_current_user

from models import Proyecto

from services.plan_service import plan_service

router = APIRouter(
    prefix="/ia",
    tags=["Inteligencia Artificial"]
)


@router.post("/generar-plan/{proyecto_id}")
def generar_plan(
    proyecto_id: int,
    db: Session = Depends(get_db),
    usuario=Depends(get_current_user)
):

    proyecto = db.query(Proyecto).filter(
        Proyecto.id == proyecto_id
    ).first()

    if proyecto is None:

        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    plan = plan_service.generar_plan(proyecto)

    return plan



# ==========================================================
# MODELOS
# ==========================================================

class CorreoIA(BaseModel):
    cliente_id: int
    proyecto_id: int

    tipo_correo: str
    asunto: str
    objetivo: str
    tono: str
    longitud: str


class PlanTrabajoIA(BaseModel):
    nombre: str
    descripcion: str
    tecnologias: list[str]
    complejidad: str
    fecha_entrega: date


# ==========================================================
# GENERAR PLAN DE TRABAJO IA
# ==========================================================

@router.post("/proyecto/{proyecto_id}/generar-plan")
def generar_plan_proyecto(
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

    planner = IAPlanner()

    tareas = planner.generar_plan(

        nombre=proyecto.nombre,

        descripcion=proyecto.descripcion,

        tecnologias=[
            "Python",
            "FastAPI",
            "React",
            "MySQL"
        ],

        complejidad="Media",

        fecha_entrega=proyecto.fecha_entrega

    )

    # ==========================================
    # Guardar el plan generado
    # ==========================================

    proyecto_service = ProyectoService(db)

    plan_guardado = proyecto_service.guardar_plan_ia(

        proyecto,

        tareas

    )

    # ==========================================
    # Respuesta
    # ==========================================

    return {

        "mensaje": "Plan generado y guardado correctamente.",

        "proyecto": proyecto.nombre,

        "total_tareas": len(plan_guardado)

    }


# ==========================================================
# GENERAR CORREO IA
# ==========================================================

@router.post("/generar")
def generar_correo(
    datos: CorreoIA,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    cliente = db.query(Cliente).filter(
        Cliente.id == datos.cliente_id
    ).first()

    if cliente is None:
        raise HTTPException(
            status_code=404,
            detail="Cliente no encontrado."
        )

    proyecto = db.query(Proyecto).filter(
        Proyecto.id == datos.proyecto_id
    ).first()

    if proyecto is None:
        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    prompt = f"""
Eres un consultor experto en comunicación empresarial.

Redacta un correo profesional listo para enviar.

===========================
CLIENTE
===========================

Nombre:
{cliente.nombre}

Empresa:
{cliente.empresa}

Correo:
{cliente.email}

Teléfono:
{cliente.telefono}

===========================
PROYECTO
===========================

Nombre:
{proyecto.nombre}

Descripción:
{proyecto.descripcion}

Estado:
{proyecto.estado}

===========================
FREELANCER
===========================

Nombre:
{usuario.nombre}

Correo:
{usuario.email}

Cargo:
Freelancer

===========================
SOLICITUD
===========================

Tipo de correo:
{datos.tipo_correo}

Asunto:
{datos.asunto}

Objetivo:
{datos.objetivo}

Tono:
{datos.tono}

Longitud:
{datos.longitud}

Genera un correo completamente profesional.

No utilices marcadores como:

[Nombre]

[Empresa]

[Tu nombre]

La despedida debe ser exactamente:

Saludos cordiales,

{usuario.nombre}

Freelancer

Correo:
{usuario.email}
"""

    respuesta = client.chat.completions.create(

        model="llama-3.3-70b-versatile",

        messages=[

            {
                "role": "system",
                "content": "Eres un experto en redacción de correos empresariales."
            },

            {
                "role": "user",
                "content": prompt
            }

        ]

    )

    return {

        "mensaje": "Correo generado correctamente.",

        "correo": respuesta.choices[0].message.content

    }