import { useState } from "react";

import TareaForm from "./TareaForm";
import TareaLista from "./TareaLista";

export default function Tareas({ proyecto, volver }) {

    const [actualizar, setActualizar] = useState(0);
    const [tareaEditar, setTareaEditar] = useState(null);

    function recargar(){

        setActualizar(v => v + 1);

    }

    return(

        <div className="space-y-6">

            <button
                onClick={volver}
                className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
            >
                ← Volver a proyectos
            </button>

            <div className="bg-gray-800 rounded-lg p-6">

                <h1 className="text-3xl font-bold">

                    {proyecto.nombre}

                </h1>

                <p className="text-gray-400 mt-2">

                    {proyecto.descripcion}

                </p>

            </div>

            <TareaForm
                proyecto={proyecto}
                recargar={recargar}
                tareaEditar={tareaEditar}
                limpiarEdicion={() => setTareaEditar(null)}
            />

            <TareaLista
                proyecto={proyecto}
                actualizar={actualizar}
                editarTarea={setTareaEditar}
            />

        </div>

    );

}