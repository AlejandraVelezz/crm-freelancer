from models import Proyecto, ProyectoTarea


class WorkflowProgress:

    def __init__(self, db):

        self.db = db

    # ==========================================
    # Calcular progreso del proyecto
    # ==========================================

    def calcular_progreso(self, proyecto_id: int):

        tareas = (
            self.db.query(ProyectoTarea)
            .filter(
                ProyectoTarea.proyecto_id == proyecto_id
            )
            .all()
        )

        if not tareas:
            return 0

        completadas = sum(
            1
            for tarea in tareas
            if tarea.completada
        )

        porcentaje = round(
            (completadas / len(tareas)) * 100
        )

        return porcentaje

    # ==========================================
    # Actualizar proyecto
    # ==========================================

    def actualizar_proyecto(self, proyecto_id: int):

        proyecto = (
            self.db.query(Proyecto)
            .filter(
                Proyecto.id == proyecto_id
            )
            .first()
        )

        if proyecto is None:
            return None

        progreso = self.calcular_progreso(
            proyecto_id
        )

        proyecto.progreso = progreso

        if progreso == 0:

            proyecto.estado = "Pendiente"

        elif progreso < 100:

            proyecto.estado = "En desarrollo"

        else:

            proyecto.estado = "Finalizado"

        self.db.commit()

        self.db.refresh(proyecto)

        return proyecto