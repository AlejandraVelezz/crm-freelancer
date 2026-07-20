import "./Workflow.css";

export default function WorkflowTask({

    tarea,

    onCompletar

}) {

    return (

        <div
            className={`workflow-task ${tarea.completada ? "done" : ""}`}
        >

            <div className="workflow-task-info">

                <h4>{tarea.titulo}</h4>

                <p>{tarea.descripcion}</p>

                <div className="workflow-meta">

                    <span>📌 {tarea.prioridad}</span>

                    <span>⏱ {tarea.horas_estimadas} h</span>

                    <span>⚠ {tarea.riesgo}</span>

                </div>

            </div>

            <button

                disabled={tarea.completada}

                onClick={() => onCompletar(tarea.id)}

                className="workflow-button"

            >

                {

                    tarea.completada

                        ? "Completada"

                        : "Completar"

                }

            </button>

        </div>

    );

}