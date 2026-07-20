import { useEffect, useState } from "react";
import axios from "axios";

function MisProyectos() {

    const [proyectos, setProyectos] = useState([]);

    useEffect(() => {

        cargarProyectos();

    }, []);

    async function cargarProyectos() {

        try {

            const token = localStorage.getItem("token");

            const respuesta = await axios.get(

                "http://127.0.0.1:8000/proyectos/",

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setProyectos(respuesta.data);

        }

        catch (error) {

            console.error(error);

        }

    }

    return (

        <div>

            <h1 className="text-3xl font-bold mb-6">

                Mis proyectos

            </h1>

            <div className="overflow-auto rounded-xl bg-white shadow">

                <table className="w-full">

                    <thead className="bg-slate-100">

                        <tr>

                            <th className="p-4 text-left">
                                Proyecto
                            </th>

                            <th className="p-4 text-left">
                                Estado
                            </th>

                            <th className="p-4 text-left">
                                Progreso
                            </th>

                            <th className="p-4 text-left">
                                Entrega
                            </th>

                            <th className="p-4 text-left">
                                Freelancer
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            proyectos.map((proyecto) => (

                                <tr
                                    key={proyecto.id}
                                    className="border-t"
                                >

                                    <td className="p-4">

                                        {proyecto.nombre}

                                    </td>

                                    <td className="p-4">

                                        {proyecto.estado}

                                    </td>

                                    <td className="p-4">

                                        {proyecto.progreso}%

                                    </td>

                                    <td className="p-4">

                                        {proyecto.fecha_entrega}

                                    </td>

                                    <td className="p-4">

                                        {proyecto.usuario?.nombre}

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

export default MisProyectos;