from sqlalchemy.orm import Session

from models import Proyecto

from services.workflow.workflow_engine import WorkflowEngine
from services.workflow.workflow_progress import WorkflowProgress
from services.workflow.workflow_rules import WorkflowRules
from services.workflow.workflow_notifications import WorkflowNotifications


class WorkflowService:

    def __init__(self, db: Session):

        self.db = db

        self.engine = WorkflowEngine(db)

        self.progress = WorkflowProgress(db)

        self.rules = WorkflowRules(db)

        self.notifications = WorkflowNotifications(db)

    # ==========================================================
    # ACTUALIZAR PROYECTO
    # ==========================================================

    def actualizar_proyecto(self, proyecto_id: int):

        proyecto = self.progress.actualizar_proyecto(
            proyecto_id
        )

        return proyecto

    # ==========================================================
    # OBTENER SIGUIENTE TAREA
    # ==========================================================

    def siguiente_tarea(self, proyecto_id: int):

        return self.engine.siguiente_tarea(
            proyecto_id
        )

    # ==========================================================
    # OBTENER TAREAS DISPONIBLES
    # ==========================================================

    def tareas_disponibles(self, proyecto_id: int):

        return self.rules.tareas_disponibles(
            proyecto_id
        )

    # ==========================================================
    # COMPLETAR TAREA
    # ==========================================================

    def completar_tarea(self, tarea):

        tarea.estado = "Completada"

        tarea.completada = True

        tarea.porcentaje = 100

        self.db.commit()

        proyecto = self.progress.actualizar_proyecto(
            tarea.proyecto_id
        )

        siguiente = self.engine.siguiente_tarea(
            tarea.proyecto_id
        )

        disponibles = self.rules.tareas_disponibles(
            tarea.proyecto_id
        )

        respuesta = {

            "proyecto": proyecto,

            "siguiente_tarea": siguiente,

            "tareas_disponibles": disponibles,

            "notificaciones": []

        }

        if proyecto.estado == "Finalizado":

            respuesta["notificaciones"].append(

                self.notifications.proyecto_finalizado(
                    proyecto
                )

            )

        elif siguiente:

            respuesta["notificaciones"].append(

                self.notifications.nueva_tarea(
                    siguiente
                )

            )

        return respuesta
    # ==========================================================
# OBTENER WORKFLOW COMPLETO
# ==========================================================

def obtener_workflow(
    self,
    proyecto_id: int
):

    proyecto = self.progress.actualizar_proyecto(
        proyecto_id
    )

    siguiente = self.engine.siguiente_tarea(
        proyecto_id
    )

    disponibles = self.rules.tareas_disponibles(
        proyecto_id
    )

    return {

        "proyecto": {

            "id": proyecto.id,

            "nombre": proyecto.nombre,

            "estado": proyecto.estado,

            "progreso": proyecto.progreso

        },

        "siguiente_tarea": (

            {

                "id": siguiente.id,

                "titulo": siguiente.titulo,

                "descripcion": siguiente.descripcion,

                "fase": siguiente.fase,

                "prioridad": siguiente.prioridad,

                "horas_estimadas": siguiente.horas_estimadas,

                "riesgo": siguiente.riesgo

            }

            if siguiente else None

        ),

        "tareas_disponibles": [

            {

                "id": t.id,

                "titulo": t.titulo,

                "fase": t.fase,

                "estado": t.estado

            }

            for t in disponibles

        ]

    }