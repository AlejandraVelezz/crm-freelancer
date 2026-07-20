from enum import Enum


class EstadoProyecto(str, Enum):

    SOLICITADO = "Solicitado"

    ASIGNADO = "Asignado"

    EN_DESARROLLO = "En desarrollo"

    EN_REVISION = "En revisión"

    FINALIZADO = "Finalizado"

    CANCELADO = "Cancelado"