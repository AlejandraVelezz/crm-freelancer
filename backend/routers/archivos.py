from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from pathlib import Path
import shutil
from datetime import datetime

from database import get_db
from dependencies import get_current_user
from models import Archivo, Usuario

router = APIRouter(
    prefix="/archivos",
    tags=["Archivos"]
)

# Carpeta donde se guardarán los archivos
UPLOAD_DIR = Path("uploads/proyectos")

UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


@router.post("/subir/{proyecto_id}")
def subir_archivo(
    proyecto_id: int,
    archivo: UploadFile = File(...),
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    carpeta = UPLOAD_DIR / f"proyecto_{proyecto_id}"

    carpeta.mkdir(parents=True, exist_ok=True)

    ruta = carpeta / archivo.filename

    with open(ruta, "wb") as buffer:
        shutil.copyfileobj(archivo.file, buffer)

    nuevo = Archivo(

        nombre=archivo.filename,

        ruta=str(ruta),

        tipo=archivo.content_type,

        fecha=datetime.now(),

        proyecto_id=proyecto_id,

        usuario_id=usuario.id

    )

    db.add(nuevo)

    db.commit()

    db.refresh(nuevo)

    return {
        "mensaje": "Archivo subido correctamente",
        "archivo": nuevo.nombre
    }