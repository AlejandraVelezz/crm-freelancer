from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from dependencies import get_current_user

from models import (
    Proyecto,
    Tarea,
    Archivo,
    CorreoHistorial,
    Usuario,
    Cliente,
    Freelancer
)

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/")
def obtener_dashboard(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    # ==================================================
    # CONSULTA SEGÚN EL ROL
    # ==================================================

    consulta = db.query(Proyecto)

    if usuario.tipo_usuario == "Administrador":

        pass

    elif usuario.tipo_usuario == "Cliente":

        cliente = db.query(Cliente).filter(
            Cliente.usuario_id == usuario.id
        ).first()

        if cliente:

            consulta = consulta.filter(
                Proyecto.cliente_id == cliente.id
            )

    elif usuario.tipo_usuario == "Freelancer":
        
        
        freelancer = db.query(Freelancer).filter(
        Freelancer.usuario_id == usuario.id
    ).first()

        if freelancer:

            consulta = consulta.filter(
            Proyecto.freelancer_id == freelancer.id
        )
    else:

        consulta = consulta.filter(
            Proyecto.id == 0
        )

    # ==================================================
    # RESUMEN
    # ==================================================

    proyectos = consulta.all()

    ids_proyectos = [p.id for p in proyectos]

    resumen = {

        "proyectos": len(proyectos),

        "tareas": (
            db.query(Tarea)
            .filter(Tarea.proyecto_id.in_(ids_proyectos))
            .count()
            if ids_proyectos else 0
        ),

        "archivos": (
            db.query(Archivo)
            .filter(Archivo.proyecto_id.in_(ids_proyectos))
            .count()
            if ids_proyectos else 0
        ),

        "mensajes": (
            db.query(CorreoHistorial)
            .filter(CorreoHistorial.proyecto_id.in_(ids_proyectos))
            .count()
            if ids_proyectos else 0
        )

    }

    # ==================================================
    # PROYECTO ACTIVO
    # ==================================================

    proyecto = (
        consulta
        .filter(
            Proyecto.estado != "Finalizado"
        )
        .order_by(
            Proyecto.fecha_solicitud.desc()
        )
        .first()
    )

    proyecto_activo = None

    freelancer_info = None

    if proyecto:

        freelancer = proyecto.freelancer

        proyecto_activo = {

            "nombre": proyecto.nombre,

            "descripcion": proyecto.descripcion,

            "estado": proyecto.estado,

            "progreso": proyecto.progreso,

            "entrega": (
                proyecto.fecha_entrega.strftime("%d/%m/%Y")
                if proyecto.fecha_entrega
                else "-"
            ),

            "freelancer": (
                freelancer.nombre
                if freelancer
                else "Sin asignar"
            )

        }

        if freelancer:

            freelancer_info = {

                "id": freelancer.id,

                "nombre": freelancer.nombre,

                "especialidad": freelancer.especialidad,

                "estado": freelancer.estado

            }

    # ==================================================
    # ACTIVIDAD RECIENTE
    # ==================================================

    actividad = []

    if ids_proyectos:

        tareas = (

            db.query(Tarea)

            .filter(
                Tarea.proyecto_id.in_(ids_proyectos)
            )

            .order_by(
                Tarea.id.desc()
            )

            .limit(5)

            .all()

        )

        for tarea in tareas:

            actividad.append({

                "id": tarea.id,

                "titulo": tarea.titulo,

                "estado": tarea.estado,

                "proyecto_id": tarea.proyecto_id

            })

    # ==================================================
    # PRÓXIMAS ENTREGAS
    # ==================================================

    entregas = []

    proximos = (

        consulta

        .filter(
            Proyecto.estado != "Finalizado"
        )

        .order_by(
            Proyecto.fecha_entrega.asc()
        )

        .limit(5)

        .all()

    )

    for p in proximos:

        entregas.append({

            "id": p.id,

            "nombre": p.nombre,

            "estado": p.estado,

            "progreso": p.progreso,

            "fecha": (
                p.fecha_entrega.strftime("%d/%m/%Y")
                if p.fecha_entrega
                else "-"
            )

        })

    # ==================================================
    # RESPUESTA
    # ==================================================

    return {

        "resumen": resumen,

        "proyectoActivo": proyecto_activo,

        "actividad": actividad,

        "freelancer": freelancer_info,

        "proximasEntregas": entregas

    }