import usePlanTrabajo from "../../hooks/usePlanTrabajo";

function colorPrioridad(prioridad) {

    switch (prioridad) {

        case "Alta":
            return "bg-red-100 text-red-700";

        case "Media":
            return "bg-yellow-100 text-yellow-700";

        case "Baja":
            return "bg-green-100 text-green-700";

        default:
            return "bg-slate-100 text-slate-700";
    }

}

function ProyectoLista({ proyecto }) {

    const {

        fases,

        cargando

    } = usePlanTrabajo(proyecto.id);

    if (cargando) {

        return (

            <div className="bg-white rounded-xl shadow p-6">

                Cargando plan de trabajo...

            </div>

        );

    }

    return (

        <div className="space-y-8">

            {

                Object.entries(fases).map(

                    ([fase, tareas]) => (

                        <div
                            key={fase}
                            className="bg-white rounded-xl shadow-lg overflow-hidden"
                        >

                            <div className="bg-slate-800 text-white px-6 py-4">

                                <h2 className="text-xl font-bold">

                                    {fase}

                                </h2>

                            </div>

                            <div className="divide-y">

                                {

                                    tareas.map((tarea) => (

                                        <div
                                            key={tarea.id}
                                            className="flex justify-between items-center px-6 py-5 hover:bg-slate-50"
                                        >

                                            <div className="space-y-2">

                                                <h3 className="font-semibold text-lg">

                                                    {tarea.titulo}

                                                </h3>

                                                <p className="text-slate-500">

                                                    {tarea.descripcion}

                                                </p>

                                                <div className="flex gap-3">

                                                    <span
                                                        className={`px-3 py-1 rounded-full text-sm ${colorPrioridad(tarea.prioridad)}`}
                                                    >

                                                        {tarea.prioridad}

                                                    </span>

                                                    <span className="text-sm text-slate-500">

                                                        ⏱ {tarea.horas_estimadas} horas

                                                    </span>

                                                </div>

                                            </div>

                                            <div>

                                                <input
                                                    type="checkbox"
                                                    checked={tarea.completada}
                                                    readOnly
                                                    className="w-6 h-6"
                                                />

                                            </div>

                                        </div>

                                    ))

                                }

                            </div>

                        </div>

                    )

                )

            }

        </div>

    );

}

export default ProyectoLista;