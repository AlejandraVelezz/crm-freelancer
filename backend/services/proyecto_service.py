from datetime import datetime

from sqlalchemy.orm import Session

from enums.estado_proyecto import EstadoProyecto

from models import (
    Proyecto,
    ProyectoTarea,
    Cliente,
    Freelancer
)

from services.plan_service import plan_service


class ProyectoService:

    def crear_proyecto(
        self,
        proyecto_data,
        db: Session
    ):

        # =====================================
        # Validar Freelancer
        # =====================================

        freelancer = db.query(Freelancer).filter(
            Freelancer.id == proyecto_data.freelancer_id
        ).first()

        if freelancer is None:
            raise Exception("Freelancer no encontrado.")

        # =====================================
        # Validar Cliente
        # =====================================

        cliente = db.query(Cliente).filter(
            Cliente.id == proyecto_data.cliente_id
        ).first()

        if cliente is None:
            raise Exception("Cliente no encontrado.")

        # =====================================
        # Crear Proyecto
        # =====================================

        proyecto = Proyecto(

            nombre=proyecto_data.nombre,

            descripcion=proyecto_data.descripcion,

            estado=EstadoProyecto.SOLICITADO.value,

            prioridad=proyecto_data.prioridad,

            presupuesto=proyecto_data.presupuesto,

            progreso=0,

            fecha_entrega=proyecto_data.fecha_entrega,

            fecha_solicitud=datetime.now(),

            cliente_id=cliente.id,

            freelancer_id=freelancer.id,

            usuario_id=freelancer.usuario_id

        )

        db.add(proyecto)
        db.commit()
        db.refresh(proyecto)

        # =====================================
        # Generar Plan con IA
        # =====================================

        try:

            plan = plan_service.generar_plan(proyecto)

            print("=" * 80)
            print("PLAN DEVUELTO POR IA")
            print(plan)
            print("=" * 80)

        except Exception as e:

            print("=" * 80)
            print("ERROR GENERANDO PLAN")
            print(e)
            print("=" * 80)

            plan = {
                "fases": []
            }

        # =====================================
        # Guardar Tareas
        # =====================================

        fases = plan.get("fases", [])

        for fase in fases:

            nombre_fase = fase.get("nombre")

            tareas = fase.get("tareas", [])

            orden = 1

            for tarea in tareas:

                nueva = ProyectoTarea(

                    proyecto_id=proyecto.id,

                    fase=nombre_fase,

                    orden=orden,

                    titulo=tarea.get("titulo"),

                    descripcion=tarea.get("descripcion"),

                    prioridad=tarea.get(
                        "prioridad",
                        "Media"
                    ),

                    horas_estimadas=tarea.get(
                        "horas_estimadas",
                        0
                    ),

                    dependencias=tarea.get(
                        "dependencias"
                    ),

                    criterios_aceptacion=tarea.get(
                        "criterios_aceptacion"
                    ),

                    entregables=tarea.get(
                        "entregables"
                    ),

                    estado="Pendiente",

                    completada=False,

                    porcentaje=0,

                    riesgo=tarea.get(
                        "riesgo",
                        "Bajo"
                    ),

                    creada_por_ia=True,

                    confianza_ia=100

                )

                db.add(nueva)

                orden += 1

        db.commit()

        db.refresh(proyecto)

        return proyecto


proyecto_service = ProyectoService()