import { useMemo } from "react";

import WorkflowProgress from "./WorkflowProgress";
import WorkflowPhase from "./WorkflowPhase";

import useWorkflow from "../../hooks/useWorkflow";
import workflowService from "../../services/workflowService";

import "./Workflow.css";

export default function WorkflowPanel({

    proyectoId,

    onActualizarProyecto

}) {

    const {

        workflow,

        cargando,

        recargar

    } = useWorkflow(proyectoId);

    // ==========================================
    // CARGANDO
    // ==========================================

    if (cargando) {

        return (

            <div className="workflow-loading">

                Cargando plan de trabajo...

            </div>

        );

    }

    // ==========================================
    // SIN PLAN
    // ==========================================

    if (!workflow || workflow.length === 0) {

        return (

            <div className="workflow-loading">

                Este proyecto aún no tiene un plan generado por IA.

            </div>

        );

    }

    // ==========================================
    // ESTADÍSTICAS
    // ==========================================

    const total = workflow.length;

    const completadas = workflow.filter(

        tarea => tarea.completada

    ).length;

    const progreso =

        total > 0

            ? Math.round((completadas / total) * 100)

            : 0;

    // ==========================================
    // AGRUPAR POR FASE
    // ==========================================

    const fases = useMemo(() => {

        const grupos = {};

        workflow.forEach((tarea) => {

            if (!grupos[tarea.fase]) {

                grupos[tarea.fase] = [];

            }

            grupos[tarea.fase].push(tarea);

        });

        return grupos;

    }, [workflow]);

    // ==========================================
    // COMPLETAR TAREA
    // ==========================================

    async function completar(id) {

        try {

            await workflowService.completarTarea(id);

            // Recargar Workflow
            await recargar();

            // Recargar Dashboard
            if (onActualizarProyecto) {

                await onActualizarProyecto();

            }

        } catch (error) {

            console.error("Error al completar tarea:", error);

        }

    }

    // ==========================================
    // RENDER
    // ==========================================

    return (

        <div className="workflow-container">

            <WorkflowProgress

                progreso={progreso}

                total={total}

                completadas={completadas}

            />

            {

                Object.entries(fases).map(

                    ([fase, tareas]) => (

                        <WorkflowPhase

                            key={fase}

                            fase={fase}

                            tareas={tareas}

                            onCompletar={completar}

                        />

                    )

                )

            }

        </div>

    );

}