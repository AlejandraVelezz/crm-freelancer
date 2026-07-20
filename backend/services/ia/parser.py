import json


class IAParser:

    @staticmethod
    def convertir(respuesta):

        try:

            datos = json.loads(respuesta)

        except Exception as e:

            raise ValueError(
                f"La IA devolvió un JSON inválido.\n{e}"
            )

        if not isinstance(datos, list):

            raise ValueError(
                "La respuesta debe ser una lista."
            )

        tareas = []

        orden_anterior = 0

        for tarea in datos:

            orden = tarea.get("orden", orden_anterior + 1)

            if orden <= orden_anterior:
                orden = orden_anterior + 1

            orden_anterior = orden

            horas = tarea.get("horas_estimadas", 1)

            try:
                horas = float(horas)
            except Exception:
                horas = 1

            prioridad = tarea.get(
                "prioridad",
                "Media"
            )

            if prioridad not in [
                "Alta",
                "Media",
                "Baja"
            ]:
                prioridad = "Media"

            riesgo = tarea.get(
                "riesgo",
                "Bajo"
            )

            if riesgo not in [
                "Bajo",
                "Medio",
                "Alto"
            ]:
                riesgo = "Bajo"

            dependencias = tarea.get(
                "dependencias",
                []
            )

            if not isinstance(
                dependencias,
                list
            ):
                dependencias = []

            criterios = tarea.get(
                "criterios_aceptacion",
                []
            )

            if not isinstance(
                criterios,
                list
            ):
                criterios = []

            entregables = tarea.get(
                "entregables",
                []
            )

            if not isinstance(
                entregables,
                list
            ):
                entregables = []

            tareas.append({

                "fase": tarea.get(
                    "fase",
                    "General"
                ),

                "orden": orden,

                "titulo": tarea.get(
                    "titulo",
                    "Sin título"
                ),

                "descripcion": tarea.get(
                    "descripcion",
                    ""
                ),

                "prioridad": prioridad,

                "horas_estimadas": horas,

                "dependencias": dependencias,

                "criterios_aceptacion": criterios,

                "entregables": entregables,

                "riesgo": riesgo

            })

        return tareas