from .client import IAClient

from .prompts import (
    SYSTEM_PROMPT,
    prompt_generar_plan
)

from .parser import IAParser


class IAPlanner:

    def __init__(self):

        self.ia = IAClient()

    # ==========================================================
    # GENERAR PLAN DE TRABAJO
    # ==========================================================

    def generar_plan(
        self,
        nombre,
        descripcion,
        tecnologias,
        complejidad,
        fecha_entrega
    ):

        prompt = prompt_generar_plan(
            nombre=nombre,
            descripcion=descripcion,
            tecnologias=tecnologias,
            complejidad=complejidad,
            fecha_entrega=fecha_entrega
        )

        respuesta = self.ia.consultar(
            SYSTEM_PROMPT,
            prompt
        )

        plan = IAParser.convertir(
            respuesta
        )

        return plan