import "./Workflow.css";

export default function WorkflowProgress({

    progreso,

    total,

    completadas

}) {

    return (

        <div className="workflow-progress">

            <div className="workflow-progress-top">

                <h2>

                    Progreso del Proyecto

                </h2>

                <span>

                    {progreso} %

                </span>

            </div>

            <div className="workflow-progress-bar">

                <div

                    className="workflow-progress-fill"

                    style={{

                        width: `${progreso}%`

                    }}

                />

            </div>

            <div className="workflow-progress-info">

                <span>

                    {completadas} de {total} tareas completadas

                </span>

            </div>

        </div>

    );

}