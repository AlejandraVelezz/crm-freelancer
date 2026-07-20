import WorkflowTask from "./WorkflowTask";

export default function WorkflowPhase({

    fase,

    tareas,

    onCompletar

}) {

    return (

        <div className="workflow-phase">

            <div className="workflow-phase-header">

                <h2>

                    {fase}

                </h2>

                <span>

                    {tareas.length} tareas

                </span>

            </div>

            <div className="workflow-phase-body">

                {

                    tareas.map(

                        tarea => (

                            <WorkflowTask

                                key={tarea.id}

                                tarea={tarea}

                                onCompletar={onCompletar}

                            />

                        )

                    )

                }

            </div>

        </div>

    );

}