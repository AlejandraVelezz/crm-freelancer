export default function TareaCard({

    tarea,
    editarTarea,
    eliminarTarea

}) {

    return (

        <div className="bg-gray-800 rounded-lg p-4 shadow-lg border border-gray-700">

            <h3 className="text-lg font-bold text-white">

                {tarea.titulo}

            </h3>

            <p className="text-gray-300 mt-2">

                {tarea.descripcion}

            </p>

            <div className="mt-4">

                <span className="text-xs bg-blue-600 px-3 py-1 rounded-full">

                    {tarea.estado}

                </span>

            </div>

            <div className="flex gap-2 mt-5">

                <button
                    onClick={() => editarTarea(tarea)}
                    className="flex-1 bg-yellow-600 hover:bg-yellow-700 rounded py-2"
                >
                    ✏ Editar
                </button>

                <button
                    onClick={() => eliminarTarea(tarea.id)}
                    className="flex-1 bg-red-600 hover:bg-red-700 rounded py-2"
                >
                    🗑 Eliminar
                </button>

            </div>

        </div>

    );

}