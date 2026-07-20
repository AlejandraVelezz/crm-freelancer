import json

from services.ia_service import ia_service


class PlanTrabajoService:

    def cargar_prompt(self):

        with open(
            "prompts/plan_trabajo.txt",
            "r",
            encoding="utf-8"
        ) as archivo:

            return archivo.read()

    def generar_plan(self, proyecto):

        prompt = self.cargar_prompt()

        prompt += f"""

Proyecto

Nombre:
{proyecto.nombre}

Descripción:
{proyecto.descripcion}

"""

        respuesta = ia_service.generar_respuesta(prompt)

        # ----------------------------------
        # Limpiar respuesta de la IA
        # ----------------------------------

        respuesta = respuesta.strip()

        if respuesta.startswith("```json"):
            respuesta = respuesta.replace("```json", "")

        if respuesta.startswith("```"):
            respuesta = respuesta.replace("```", "")

        if respuesta.endswith("```"):
            respuesta = respuesta[:-3]

        respuesta = respuesta.strip()

        try:

            plan = json.loads(respuesta)

        except json.JSONDecodeError as e:

            print("=" * 80)
            print("ERROR PARSEANDO JSON DEL PLAN")
            print(e)
            print(respuesta)
            print("=" * 80)

            plan = {
                "fases": []
            }

        return plan


plan_service = PlanTrabajoService()