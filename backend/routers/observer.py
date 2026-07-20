from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import SessionLocal

from models import (
    EvidenciaObserver,
    Proyecto,
    ProyectoTarea,
)

from services.evaluador_ia import EvaluadorIA
from services.observer_service import ObserverService

from schemas import (
    EvidenciaObserverCreate,
    EvidenciaObserverResponse,
)

router = APIRouter(
    prefix="/observer",
    tags=["Observer"],
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


from datetime import date


def calcular_avance_esperado(proyecto):

    if not proyecto.fecha_inicio or not proyecto.fecha_entrega:
        return None

    hoy = date.today()

    inicio = proyecto.fecha_inicio.date()

    fin = proyecto.fecha_entrega

    if hoy <= inicio:
        return 0

    if hoy >= fin:
        return 100

    dias_totales = (fin - inicio).days

    dias_transcurridos = (hoy - inicio).days

    if dias_totales <= 0:
        return 100

    return round(
        (dias_transcurridos / dias_totales) * 100,
        2
    )
    
    
# =====================================================
# Crear evidencia enviada por el Observer
# =====================================================
@router.post(
    "/evidencias",
    response_model=EvidenciaObserverResponse,
)
def crear_evidencia(
    evidencia: EvidenciaObserverCreate,
    db: Session = Depends(get_db),
):

    proyecto = (
        db.query(Proyecto)
        .filter(Proyecto.id == evidencia.proyecto_id)
        .first()
    )

    if not proyecto:
        raise HTTPException(
            status_code=404,
            detail=f"El proyecto {evidencia.proyecto_id} no existe."
        )

    nueva = EvidenciaObserver(**evidencia.model_dump())

    db.add(nueva)
    db.commit()
    db.refresh(nueva)

    return nueva


# =====================================================
# Obtener evidencias
# =====================================================
@router.get(
    "/evidencias/{proyecto_id}",
    response_model=list[EvidenciaObserverResponse],
)
def obtener_evidencias(
    proyecto_id: int,
    db: Session = Depends(get_db),
):

    return (
        db.query(EvidenciaObserver)
        .filter(
            EvidenciaObserver.proyecto_id == proyecto_id
        )
        .order_by(EvidenciaObserver.fecha.desc())
        .all()
    )


# =====================================================
# Health
# =====================================================
@router.get("/health")
def health():

    return {
        "status": "ok",
        "service": "FreelancerOS Backend",
        "timestamp": datetime.now().isoformat()
    }


# =====================================================
# Sincronizar proyecto con GitHub
# =====================================================
@router.post("/sincronizar/{proyecto_id}")
def sincronizar_proyecto(
    proyecto_id: int,
    db: Session = Depends(get_db),
):

    proyecto = (
        db.query(Proyecto)
        .filter(Proyecto.id == proyecto_id)
        .first()
    )

    if proyecto is None:
        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    if not proyecto.repositorio_git:
        raise HTTPException(
            status_code=400,
            detail="El proyecto no tiene un repositorio configurado."
        )

    observer = ObserverService()

    evidencia = observer.sincronizar(
        db,
        proyecto
    )

    return {
        "mensaje": "Sincronización completada.",
        "evidencia_id": evidencia.id,
        "commit": evidencia.commit_hash
    }
    
# =====================================================
# Evaluar proyecto con IA
# =====================================================
@router.post("/evaluar/{proyecto_id}")
def evaluar_proyecto(
    proyecto_id: int,
    db: Session = Depends(get_db),
):

    proyecto = (
        db.query(Proyecto)
        .filter(Proyecto.id == proyecto_id)
        .first()
    )

    if proyecto is None:
        raise HTTPException(
            status_code=404,
            detail="Proyecto no encontrado."
        )

    evidencia = (
        db.query(EvidenciaObserver)
        .filter(
            EvidenciaObserver.proyecto_id == proyecto.id
        )
        .order_by(EvidenciaObserver.fecha.desc())
        .first()
    )

    if evidencia is None:
        raise HTTPException(
            status_code=404,
            detail="El proyecto aún no tiene evidencias."
        )

    tareas = (
        db.query(ProyectoTarea)
        .filter(
            ProyectoTarea.proyecto_id == proyecto.id
        )
        .all()
    )

    evaluador = EvaluadorIA()

    # =====================================================
    # Evaluar cada tarea
    # =====================================================
    for tarea in tareas:

        resultado = evaluador.evaluar(
            proyecto,
            tarea,
            evidencia
        )

        # Si el commit no corresponde a esta tarea,
        # no se modifica.
        if not resultado["corresponde"]:
            continue

        tarea.estado = resultado["estado"]
        tarea.porcentaje = resultado["porcentaje"]

        tarea.completada = (
            resultado["estado"] == "Completada"
        )

        tarea.confianza_ia = resultado["confianza"]

        tarea.motivo_recomendacion = resultado["explicacion"]

        tarea.evidencia_resumen = evidencia.resumen

        tarea.ultima_revision_ia = datetime.now()

    # =====================================================
    # Calcular avance del proyecto
    # según las horas estimadas
    # =====================================================

    total_horas = sum(
        t.horas_estimadas
        for t in tareas
    )

    if total_horas > 0:

        promedio = (
            sum(
                t.horas_estimadas * t.porcentaje
                for t in tareas
            )
            / total_horas
        )

    else:

        promedio = 0

    proyecto.avance_real = promedio
    # Guardar la calidad del último análisis
    proyecto.calidad_codigo = evidencia.score_calidad
    avance_esperado = calcular_avance_esperado(proyecto)
    proyecto.ultima_sincronizacion = datetime.now()

    # =====================================================
    # Riesgo simple (lo mejoraremos después)
    # =====================================================

    if avance_esperado is None:

        proyecto.riesgo_proyecto = 0

    else:

        diferencia = avance_esperado - promedio

        riesgo = 0

        # Riesgo por retraso
        if diferencia > 20:
            riesgo += 50

        elif diferencia > 5:
            riesgo += 25

    # Riesgo por calidad del código
    if evidencia.score_calidad < 50:
        riesgo += 40

    elif evidencia.score_calidad < 70:
        riesgo += 20

    proyecto.riesgo_proyecto = min(riesgo, 100)

    db.commit()

    return {
    "avance_real": round(promedio, 2),
    "avance_esperado": avance_esperado,
    "diferencia": (
        None
        if avance_esperado is None
        else round(avance_esperado - promedio, 2)
    ),
    "calidad_codigo": proyecto.calidad_codigo,
    "riesgo": proyecto.riesgo_proyecto,
    "tareas_evaluadas": len(tareas),
    "mensaje": "Proyecto evaluado correctamente."
    
}