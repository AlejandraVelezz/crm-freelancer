from models import ProyectoTarea


class WorkflowEngine:

    def __init__(self, db):

        self.db = db

    # ==========================================
    # Obtener siguiente tarea disponible
    # ==========================================

    def siguiente_tarea(self, proyecto_id):

        tareas = (

            self.db.query(
                ProyectoTarea
            )

            .filter(
                ProyectoTarea.proyecto_id == proyecto_id
            )

            .order_by(
                ProyectoTarea.orden
            )

            .all()

        )

        for tarea in tareas:

            if not tarea.completada:

                return tarea

        return None