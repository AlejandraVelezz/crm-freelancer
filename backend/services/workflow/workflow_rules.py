from models import ProyectoTarea


class WorkflowRules:

    def __init__(self, db):

        self.db = db

    # ==========================================
    # ¿La tarea puede iniciarse?
    # ==========================================

    def puede_iniciar(self, tarea: ProyectoTarea):

        # Si no tiene dependencias,
        # puede iniciarse inmediatamente.

        if not tarea.dependencias:
            return True

        try:

            import json

            dependencias = json.loads(
                tarea.dependencias
            )

        except Exception:

            dependencias = []

        if len(dependencias) == 0:
            return True

        # Verificar que todas las tareas
        # de las que depende estén completas.

        for orden in dependencias:

            dependencia = (

                self.db.query(
                    ProyectoTarea
                )

                .filter(
                    ProyectoTarea.proyecto_id == tarea.proyecto_id,
                    ProyectoTarea.orden == orden
                )

                .first()

            )

            if dependencia is None:

                return False

            if not dependencia.completada:

                return False

        return True

    # ==========================================
    # Obtener tareas disponibles
    # ==========================================

    def tareas_disponibles(self, proyecto_id: int):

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

        disponibles = []

        for tarea in tareas:

            if tarea.completada:
                continue

            if self.puede_iniciar(tarea):

                disponibles.append(tarea)

        return disponibles