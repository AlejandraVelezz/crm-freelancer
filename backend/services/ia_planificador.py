import json
from groq import Groq
from config import settings
from models import Fase, ProyectoTarea
client = Groq(api_key=settings.GROQ_API_KEY)
import re


def generar_plan(proyecto):

    prompt = f"""
Eres un Project Manager Senior especializado en proyectos freelance.

Proyecto:
{proyecto.nombre}

Tipo:
{proyecto.tipo}

Nivel:
{proyecto.nivel}

Tecnologías:
{proyecto.tecnologias}

Descripción:
{proyecto.descripcion}

Prioridad:
{proyecto.prioridad}

Presupuesto:
{proyecto.presupuesto}

Fecha inicio:
{proyecto.fecha_inicio}

Fecha entrega:
{proyecto.fecha_entrega}

Genera únicamente un objeto JSON válido.

Formato esperado:

{
  "fases":[
    {
      "nombre":"",
      "porcentaje":25,
      "tareas":[
        {
          "titulo":"",
          "descripcion":"",
          "prioridad":"Alta",
          "horas_estimadas":8,
          "dependencias":"",
          "criterios_aceptacion":"",
          "entregables":"",
          "riesgo":"Bajo"
        }
      ]
    }
  ]
}

La suma de todos los porcentajes debe ser exactamente 100.

No escribas explicaciones.

No uses markdown.

No uses ```json.

Devuelve únicamente el JSON.
"""

    respuesta = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0.3
    )

    #contenido = respuesta.choices[0].message.content

    #return json.loads(contenido)
    contenido = respuesta.choices[0].message.content

    print("\n==============================")
    print("RESPUESTA DE GROQ")
    print("==============================")
    print(contenido)
    print("==============================\n")

    contenido = re.sub(r"```json|```", "", contenido).strip()
    plan = json.loads(contenido)

    return plan


def guardar_plan(db, proyecto, plan):

    db.query(ProyectoTarea).filter(
        ProyectoTarea.proyecto_id == proyecto.id
    ).delete()

    db.query(Fase).filter(
        Fase.proyecto_id == proyecto.id
    ).delete()

    db.commit()

    orden = 1

    for fase in plan["fases"]:

        nueva_fase = Fase(
            proyecto_id=proyecto.id,
            nombre=fase["nombre"],
            descripcion="Generada por IA",
            orden=orden,
            porcentaje=fase["porcentaje"],
            estado="Pendiente"
        )

        db.add(nueva_fase)
        db.commit()
        db.refresh(nueva_fase)

        orden += 1

        for indice, tarea in enumerate(fase["tareas"], start=1):

            nueva_tarea = ProyectoTarea(

            proyecto_id=proyecto.id,

            fase=nueva_fase.nombre,

            orden=indice,

            titulo=tarea["titulo"],

            descripcion=tarea.get(
                "descripcion",
                ""
            ),

            estado="Pendiente",

            completada=False,

            porcentaje=0,

            prioridad=tarea.get(
                "prioridad",
                "Media"
            ),

            horas_estimadas=tarea.get(
                "horas_estimadas",
                0
            ),

            horas_reales=0,

            dependencias=tarea.get(
                "dependencias",
                ""
            ),

            criterios_aceptacion=tarea.get(
                "criterios_aceptacion",
                ""
            ),

            entregables=tarea.get(
                "entregables",
                ""
            ),

            riesgo=tarea.get(
                "riesgo",
                "Bajo"
            ),

            creada_por_ia=True,

            confianza_ia=100

        )   

        db.add(nueva_tarea)

    db.commit()