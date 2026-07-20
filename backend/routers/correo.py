from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from email.mime.text import MIMEText
from email.header import Header
from email.utils import formataddr
import smtplib
from datetime import datetime

from database import get_db
from dependencies import get_current_user
from models import (
    Usuario,
    Cliente,
    Proyecto,
    CorreoHistorial
)
from config import settings

router = APIRouter(
    prefix="/correo",
    tags=["Correos"]
)


# ==========================================================
# MODELO
# ==========================================================

class EnviarCorreo(BaseModel):

    cliente_id: int

    proyecto_id: int

    asunto: str

    contenido: str


# ==========================================================
# ENVIAR CORREO
# ==========================================================

@router.post("/enviar")
def enviar_correo(

    datos: EnviarCorreo,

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

    # =====================================================
    # CREAR MENSAJE
    # =====================================================

    mensaje = MIMEText(

        datos.contenido,

        "plain",

        "utf-8"

    )

    mensaje["Subject"] = str(

        Header(datos.asunto, "utf-8")

    )

    mensaje["From"] = formataddr(

        (

            "CRM Freelancer",

            settings.EMAIL_USER

        )

    )

    mensaje["To"] = cliente.email

    try:

        servidor = smtplib.SMTP(

            "smtp.gmail.com",

            587

        )

        servidor.starttls()

        servidor.login(

            settings.EMAIL_USER,

            settings.EMAIL_PASSWORD

        )

        servidor.send_message(mensaje)

        servidor.quit()

        historial = CorreoHistorial(

            cliente_id=cliente.id,

            proyecto_id=proyecto.id,

            usuario_id=usuario.id,

            asunto=datos.asunto,

            contenido=datos.contenido,

            fecha=datetime.now()

        )

        db.add(historial)

        db.commit()

        db.refresh(historial)

        return {

            "mensaje": "Correo enviado correctamente.",

            "historial_id": historial.id

        }

    except Exception as e:

        db.rollback()

        raise HTTPException(

            status_code=500,

            detail=str(e)

        )