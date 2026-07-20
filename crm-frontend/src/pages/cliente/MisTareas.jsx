import { useEffect, useState } from "react";
import axios from "axios";

function MisTareas() {

    const [tareas, setTareas] = useState([]);

    useEffect(() => {

        cargarTareas();

    }, []);

    async function cargarTareas() {

        try {

            const token = localStorage.getItem("token");

            const proyectos = await axios.get(

                "http://127.0.0.1:8000/proyectos/",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            let lista = [];

            for (const proyecto of proyectos.data) {

                const respuesta = await axios.get(

                    `http://127.0.0.1:8000/tareas/proyecto/${proyecto.id}`,

                    {

                        headers: {

                            Authorization: `Bearer ${token}`

                        }

                    }

                );

                lista.push(

                    ...respuesta.data.map(t => ({

                        ...t,

                        proyecto: proyecto.nombre

                    }))

                );

            }

            setTareas(lista);

        }

        catch (error) {

            console.log(error);

        }

    }

    return (

        <div>

            <h1 className="text-3xl font-bold mb-6">

                Mis tareas

            </h1>

            <div className="bg-white rounded-xl shadow overflow-auto">

                <table className="w-full">

                    <thead className="bg-slate-100">

                        <tr>

                            <th className="p-4 text-left">

                                Proyecto

                            </th>

                            <th className="p-4 text-left">

                                Tarea

                            </th>

                            <th className="p-4 text-left">

                                Estado

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            tareas.map((tarea) => (

                                <tr
                                    key={tarea.id}
                                    className="border-t"
                                >

                                    <td className="p-4">

                                        {tarea.proyecto}

                                    </td>

                                    <td className="p-4">

                                        {tarea.titulo}

                                    </td>

                                    <td className="p-4">

                                        {tarea.estado}

                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default MisTareas;