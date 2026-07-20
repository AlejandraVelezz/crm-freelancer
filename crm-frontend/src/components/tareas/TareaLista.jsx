import { useEffect, useState } from "react";
import axios from "axios";
//import TareaCard from "./TareaCard";
import TareaCard from "../proyectos/TareaCard";

const API = "http://127.0.0.1:8000";

export default function TareaLista({

    proyecto,
    actualizar,
    editarTarea

}) {
    const token = localStorage.getItem("token");

    const [tareas, setTareas] = useState([]);

    useEffect(() => {

        cargarTareas();

    }, [proyecto, actualizar]);

    async function cargarTareas() {

        try {

            const res = await axios.get(

                API + "/tareas/proyecto/" + proyecto.id,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setTareas(res.data);

        }

        catch (error) {

            console.log(error);

        }

    }

    async function eliminarTarea(id) {

        if (!window.confirm("¿Eliminar esta tarea?")) return;

        try {

            await axios.delete(

                API + "/tareas/" + id,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            cargarTareas();

        }

        catch (error) {

            console.log(error);

        }

    }

    return (

    <div>

        <h2 className="text-2xl font-bold mb-6">

            Tablero de tareas

        </h2>

        <div className="grid grid-cols-3 gap-6">

            {/* Pendientes */}

            <div className="bg-gray-900 rounded-lg p-4">

                <h3 className="text-yellow-400 font-bold text-xl mb-4">

                    Pendientes

                </h3>

                {

                    tareas
                        .filter(t => t.estado === "Pendiente")
                        .map(tarea => (

                            <div className="mb-4" key={tarea.id}>

                                <TareaCard
                                    tarea={tarea}
                                    editarTarea={editarTarea}
                                    eliminarTarea={eliminarTarea}
                                />

                            </div>

                        ))

                }

            </div>

            {/* En proceso */}

            <div className="bg-gray-900 rounded-lg p-4">

                <h3 className="text-blue-400 font-bold text-xl mb-4">

                    En proceso

                </h3>

                {

                    tareas
                        .filter(t => t.estado === "En proceso")
                        .map(tarea => (

                            <div className="mb-4" key={tarea.id}>

                                <TareaCard
                                    tarea={tarea}
                                    editarTarea={editarTarea}
                                    eliminarTarea={eliminarTarea}
                                />

                            </div>

                        ))

                }

            </div>

            {/* Finalizadas */}

            <div className="bg-gray-900 rounded-lg p-4">

                <h3 className="text-green-400 font-bold text-xl mb-4">

                    Finalizadas

                </h3>

                {

                    tareas
                        .filter(t => t.estado === "Finalizado")
                        .map(tarea => (

                            <div className="mb-4" key={tarea.id}>

                                <TareaCard
                                    tarea={tarea}
                                    editarTarea={editarTarea}
                                    eliminarTarea={eliminarTarea}
                                />

                            </div>

                        ))

                }

            </div>

        </div>

    </div>

);

}