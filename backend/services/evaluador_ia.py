import json
import re

from groq import Groq

from config import settings


client = Groq(
    api_key=settings.GROQ_API_KEY
)


class EvaluadorIA:

    def evaluar(
        self,
        proyecto,
        tarea,
        evidencia
    ):

        prompt = f"""
Eres un Tech Lead Senior y Project Manager especializado en desarrollo de software.

Analiza la evidencia del commit y determina si corresponde a la tarea indicada.

Debes evaluar:

- Si el commit pertenece a esta tarea.
- Qué porcentaje real avanzó la tarea.
- Si la tarea quedó completada.
- La calidad del trabajo realizado.
- Si existen riesgos técnicos.
- Si el proyecto

{proyecto.nombre}

------------------------------------

TAREA

Título:
{tarea.titulo}

Descripción:
{tarea.descripcion}

Criterios:

{tarea.criterios_aceptacion}

Entregables:

{tarea.entregables}

------------------------------------

EVIDENCIA

Commit:

{evidencia.commit_hash}

Mensaje:

{evidencia.resumen}

Archivos creados:

{evidencia.archivos_creados}

Archivos modificados:

{evidencia.archivos_modificados}

Líneas agregadas:

{evidencia.lineas_agregadas}

Líneas eliminadas:

{evidencia.lineas_eliminadas}

------------------------------------

Responde ÚNICAMENTE un JSON válido.

{
    "corresponde": true,
    "confianza": 95,
    "estado": "Completada",
    "porcentaje": 100,
    "explicacion": "Explica por qué llegaste a esa conclusión.",
    "alertas": [],
    "recomendaciones": []
}

Reglas:

- "corresponde" debe ser true únicamente si el commit pertenece claramente a esta tarea.
- Si el commit no pertenece a esta tarea, responde:
  - corresponde = false
  - porcentaje = 0
  - estado = "Pendiente"
- "porcentaje" debe representar únicamente el avance de ESTA tarea.
- "alertas" debe ser una lista de advertencias sobre el código, si existen.
- "recomendaciones" debe ser una lista de sugerencias de mejora.
- No escribas texto adicional.
- No uses Markdown.
- Devuelve únicamente el JSON.
"""

        respuesta = client.chat.completions.create(

            model="llama-3.3-70b-versatile",

            temperature=0.2,

            messages=[

                {

                    "role":"user",

                    "content":prompt

                }

            ]

        )

        contenido = respuesta.choices[0].message.content

        contenido = re.sub(
            r"```json|```",
            "",
            contenido
        ).strip()

        try:
            return json.loads(contenido)
        except Exception:

            print("\nERROR RESPUESTA IA")
            print(contenido)

            return {
    "corresponde": False,
    "confianza": 0,
    "estado": "Pendiente",
    "porcentaje": 0,
    "explicacion": "La IA devolvió una respuesta inválida.",
    "alertas": [],
    "recomendaciones": []
}