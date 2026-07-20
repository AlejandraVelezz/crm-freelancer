from models import Proyecto


class WorkflowNotifications:

    def __init__(self, db):

        self.db = db

    # ==========================================
    # Nueva tarea disponible
    # ==========================================

    def nueva_tarea(self, tarea):

        return {

            "tipo": "Nueva tarea",

            "titulo": tarea.titulo,

            "mensaje": f"La tarea '{tarea.titulo}' ya puede iniciarse."

        }

    # ==========================================
    # Proyecto finalizado
    # ==========================================

    def proyecto_finalizado(self, proyecto: Proyecto):

        return {

            "tipo": "Proyecto",

            "mensaje": f"El proyecto '{proyecto.nombre}' fue finalizado correctamente."

        }

    # ==========================================
    # Cambio de fase
    # ==========================================

    def cambio_fase(self, fase):

        return {

            "tipo": "Fase",

            "mensaje": f"Se inició la fase '{fase}'."

        }