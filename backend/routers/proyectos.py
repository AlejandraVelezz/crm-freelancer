from datetime import datetime
from models import Proyecto, ProyectoTarea
from services.proyecto_service import proyecto_service
from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session, joinedload

from database import get_db
from dependencies import get_current_user

from enums.estado_proyecto import EstadoProyecto

from models import (
    Proyecto,
    ProyectoTarea,
    Usuario,
    Cliente,
    Freelancer
)

from schemas import (
    ProyectoCreate,
    ProyectoUpdate,
    ProyectoResponse
)



router = APIRouter(
    prefix="/proyectos",
    tags=["Proyectos"]
)


# ==========================================
# LISTAR TODOS
# ==========================================

@router.get("/", response_model=list[ProyectoResponse])
def listar_proyectos(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    consulta = (
        db.query(Proyecto)
        .options(
            joinedload(Proyecto.cliente),
            joinedload(Proyecto.usuario),
            joinedload(Proyecto.freelancer)
        )
    )

    # --------------------------------------
    # ADMINISTRADOR
    # --------------------------------------

    if usuario.tipo_usuario == "Administrador":

        return consulta.all()

    # --------------------------------------
    # CLIENTE
    # --------------------------------------

    elif usuario.tipo_usuario == "Cliente":

        cliente = db.query(Cliente).filter(
            Cliente.usuario_id == usuario.id
        ).first()

        if cliente is None:

            raise HTTPException(
                status_code=404,
                detail="Cliente no encontrado."
            )

        return consulta.filter(
            Proyecto.cliente_id == cliente.id
        ).all()

    # --------------------------------------
    # FREELANCER
    # --------------------------------------

    elif usuario.tipo_usuario == "Freelancer":

        return consulta.filter(
            Proyecto.usuario_id == usuario.id
        ).all()

    raise HTTPException(
        status_code=403,
        detail="No autorizado."
    )

@router.get("/mis-proyectos", response_model=list[ProyectoResponse])
def mis_proyectos(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    if usuario.tipo_usuario != "Freelancer":
        raise HTTPException(
            status_code=403,
            detail="Solo freelancers."
        )

    freelancer = (
        db.query(Freelancer)
        .filter(Freelancer.usuario_id == usuario.id)
        .first()
    )

    if freelancer is None:
        raise HTTPException(
            status_code=404,
            detail="Freelancer no encontrado."
        )

    return (
        db.query(Proyecto)
        .options(
            joinedload(Proyecto.cliente),
            joinedload(Proyecto.freelancer)
        )
        .filter(
            Proyecto.freelancer_id == freelancer.id
        )
        .all()
    )
    
    
    
@router.get("/{proyecto_id}")
def obtener_proyecto(
    proyecto_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    proyecto = (
    db.query(Proyecto)
    .options(
        joinedload(Proyecto.cliente),
        joinedload(Proyecto.freelancer),
        joinedload(Proyecto.tareas)
    )
    .filter(Proyecto.id == proyecto_id)
    .first()
)

    if proyecto is None:

        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    return proyecto

# ==========================================
# LISTAR POR FREELANCER
# ==========================================

@router.get(
    "/usuario/{usuario_id}",
    response_model=list[ProyectoResponse]
)
def listar_por_usuario(
    usuario_id: int,
    db: Session = Depends(get_db)
):

    return db.query(Proyecto).filter(
        Proyecto.usuario_id == usuario_id
    ).all()


# ==========================================
# LISTAR POR CLIENTE
# ==========================================

@router.get(
    "/cliente/{cliente_id}",
    response_model=list[ProyectoResponse]
)
def listar_por_cliente(
    cliente_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    return db.query(Proyecto).filter(
        Proyecto.cliente_id == cliente_id
    ).all()

# ==========================================
# CREAR PROYECTO
# ==========================================

@router.post(
    "/",
    response_model=ProyectoResponse
)
def crear_proyecto(
    proyecto: ProyectoCreate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    try:

        nuevo = proyecto_service.crear_proyecto(

            proyecto_data=proyecto,

            db=db

        )

        return nuevo

    except Exception as e:

        raise HTTPException(

            status_code=400,

            detail=str(e)

        )

# ==========================================
# ACTUALIZAR
# ==========================================

@router.put(
    "/{id}",
    response_model=ProyectoResponse
)
def actualizar_proyecto(
    id: int,
    proyecto: ProyectoUpdate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(get_current_user)
):

    existente = db.query(Proyecto).filter(
        Proyecto.id == id
    ).first()

    if existente is None:

        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    existente.nombre = proyecto.nombre

    existente.descripcion = proyecto.descripcion
    
    existente.estado = proyecto.estado


    existente.prioridad = proyecto.prioridad
    
    existente.presupuesto = proyecto.presupuesto

    existente.progreso = proyecto.progreso



    existente.fecha_entrega = proyecto.fecha_entrega

    # Permitir cambiar el freelancer

    existente.cliente_id = proyecto.cliente_id
    
    existente.freelancer_id = proyecto.freelancer_id

    db.commit()

    db.refresh(existente)

    return existente


# ==========================================
# ELIMINAR
# ==========================================

@router.delete("/{id}")
def eliminar_proyecto(
    id: int,
    db: Session = Depends(get_db)
):

    proyecto = db.query(Proyecto).filter(
        Proyecto.id == id
    ).first()

    if proyecto is None:

        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    db.delete(proyecto)

    db.commit()

    return {

        "mensaje": "Proyecto eliminado correctamente."

    }


# ==========================================
# ASIGNAR PROYECTO
# ==========================================

@router.patch("/{id}/asignar")
def asignar_proyecto(
    id: int,
    freelancer_id: int,
    db: Session = Depends(get_db)
):

    proyecto = db.query(Proyecto).filter(
        Proyecto.id == id
    ).first()

    if proyecto is None:

        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    freelancer = db.query(Freelancer).filter(
        Freelancer.id == freelancer_id
    ).first()

    if freelancer is None:

        raise HTTPException(
            status_code=404,
            detail="Freelancer no encontrado."
        )

    proyecto.usuario_id = freelancer.usuario_id
    proyecto.freelancer_id = freelancer.id

    proyecto.estado = EstadoProyecto.ASIGNADO.value

    proyecto.fecha_asignacion = datetime.now()

    db.commit()

    db.refresh(proyecto)

    return proyecto

# ==========================================
# INICIAR PROYECTO
# ==========================================

@router.patch("/{id}/iniciar")
def iniciar_proyecto(
    id: int,
    db: Session = Depends(get_db)
):

    proyecto = db.query(Proyecto).filter(
        Proyecto.id == id
    ).first()

    if proyecto is None:

        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    proyecto.estado = EstadoProyecto.EN_DESARROLLO.value

    proyecto.fecha_inicio = datetime.now()

    db.commit()

    db.refresh(proyecto)

    return proyecto


# ==========================================
# ENVIAR A REVISIÓN
# ==========================================

@router.patch("/{id}/revision")
def enviar_revision(
    id: int,
    db: Session = Depends(get_db)
):

    proyecto = db.query(Proyecto).filter(
        Proyecto.id == id
    ).first()

    if proyecto is None:

        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    proyecto.estado = EstadoProyecto.EN_REVISION.value

    db.commit()

    db.refresh(proyecto)

    return proyecto


# ==========================================
# FINALIZAR PROYECTO
# ==========================================

@router.patch("/{id}/finalizar")
def finalizar_proyecto(
    id: int,
    db: Session = Depends(get_db)
):

    proyecto = db.query(Proyecto).filter(
        Proyecto.id == id
    ).first()

    if proyecto is None:

        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    proyecto.estado = EstadoProyecto.FINALIZADO.value

    proyecto.progreso = 100

    proyecto.fecha_finalizacion = datetime.now()

    db.commit()

    db.refresh(proyecto)

    return proyecto




# ==========================================
# INICIAR PROYECTO
# ==========================================



@router.get("/{proyecto_id}/plan")
def obtener_plan_trabajo(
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

    tareas = (

        db.query(ProyectoTarea)

        .filter(
            ProyectoTarea.proyecto_id == proyecto_id
        )

        .order_by(
            ProyectoTarea.fase,
            ProyectoTarea.orden
        )

        .all()

    )

    return tareas


@router.patch("/proyecto-tareas/{tarea_id}/completar")
def completar_tarea(
    tarea_id: int,
    db: Session = Depends(get_db),
    usuario=Depends(get_current_user)
):

    tarea = db.query(ProyectoTarea).filter(
        ProyectoTarea.id == tarea_id
    ).first()

    if tarea is None:

        raise HTTPException(
            status_code=404,
            detail="La tarea no existe."
        )

    # Cambiar estado
    tarea.completada = not tarea.completada

    if tarea.completada:

        tarea.estado = "Completada"
        tarea.porcentaje = 100
        tarea.fecha_completado = datetime.now()

    else:

        tarea.estado = "Pendiente"
        tarea.porcentaje = 0
        tarea.fecha_completado = None

    db.commit()

    return {

        "mensaje": "Estado actualizado.",

        "completada": tarea.completada

    }
