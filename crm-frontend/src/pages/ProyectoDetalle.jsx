function ProyectoDetalle({ proyecto, volver }) {

    return (

        <div className="space-y-6">

            <button
                onClick={volver}
                className="bg-slate-700 text-white px-5 py-2 rounded-lg hover:bg-slate-800"
            >
                ← Volver
            </button>

            <div className="bg-white rounded-xl shadow p-8">

                <h1 className="text-3xl font-bold text-slate-800">

                    {proyecto.nombre}

                </h1>

                <p className="text-slate-500 mt-2">

                    Proyecto del cliente:

                    <span className="font-semibold">

                        {" "}

                        {proyecto.cliente?.nombre}

                    </span>

                </p>

                <div className="grid grid-cols-4 gap-5 mt-8">

                    <div className="bg-slate-100 rounded-lg p-5">

                        <p className="text-gray-500">

                            Estado

                        </p>

                        <h2 className="font-bold">

                            {proyecto.estado}

                        </h2>

                    </div>

                    <div className="bg-slate-100 rounded-lg p-5">

                        <p className="text-gray-500">

                            Progreso

                        </p>

                        <h2 className="font-bold">

                            {proyecto.progreso ?? 0}%

                        </h2>

                    </div>

                    <div className="bg-slate-100 rounded-lg p-5">

                        <p className="text-gray-500">

                            Score IA

                        </p>

                        <h2 className="font-bold text-indigo-600">

                            --

                        </h2>

                    </div>

                    <div className="bg-slate-100 rounded-lg p-5">

                        <p className="text-gray-500">

                            Tareas

                        </p>

                        <h2 className="font-bold">

                            0

                        </h2>

                    </div>

                </div>

                <div className="mt-8">

                    <div className="w-full bg-gray-200 rounded-full h-5">

                        <div

                            className="bg-blue-600 h-5 rounded-full"

                            style={{

                                width: `${proyecto.progreso ?? 0}%`

                            }}

                        ></div>

                    </div>

                </div>

                <div className="mt-8">

                    <button

                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"

                    >

                        ✨ Generar Plan con IA

                    </button>

                </div>

            </div>

            <div className="bg-white rounded-xl shadow p-8">

                <h2 className="text-2xl font-bold">

                    Tareas

                </h2>

                <p className="text-gray-500 mt-4">

                    Este proyecto aún no tiene tareas.

                </p>

            </div>

        </div>

    );

}

export default ProyectoDetalle;