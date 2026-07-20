import { useEffect, useState } from "react";
import axios from "axios";

const API_USUARIOS = "http://127.0.0.1:8000/usuarios/";
const API_PROYECTOS = "http://127.0.0.1:8000/proyectos/";

export default function ProyectoForm({ recargarProyectos }) {

    const token = localStorage.getItem("token");

    const [usuarios, setUsuarios] = useState([]);

    const [proyecto, setProyecto] = useState({
        nombre: "",
        descripcion: "",
        estado: "Pendiente",
        usuario_id: ""
    });

    useEffect(() => {
        cargarFreelancers();
    }, []);

    async function cargarFreelancers() {

        try {

            const res = await axios.get(

                API_USUARIOS + "freelancers",

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setUsuarios(res.data);

        }

        catch (error) {

            console.log(error);

            alert("No fue posible cargar los freelancers.");

        }

    }

    async function guardarProyecto(e) {

        e.preventDefault();

        try {

            await axios.post(

                API_PROYECTOS,

                proyecto,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            alert("Proyecto creado correctamente.");

            if (recargarProyectos) {
                recargarProyectos();
            }

            setProyecto({
                nombre: "",
                descripcion: "",
                estado: "Pendiente",
                usuario_id: ""
            });

        }

        catch (error) {

            console.log(error);

            alert(
                error.response?.data?.detail ||
                "No fue posible crear el proyecto."
            );

        }

    }

    return (

        <div className="bg-gray-800 rounded-lg p-6">

            <h2 className="text-2xl font-bold mb-6">

                Nuevo Proyecto

            </h2>

            <form
                onSubmit={guardarProyecto}
                className="space-y-4"
            >

                <input
                    className="w-full p-3 rounded bg-gray-700"
                    placeholder="Nombre del proyecto"
                    value={proyecto.nombre}
                    onChange={(e) =>
                        setProyecto({
                            ...proyecto,
                            nombre: e.target.value
                        })
                    }
                    required
                />

                <textarea
                    className="w-full p-3 rounded bg-gray-700"
                    placeholder="Descripción del proyecto"
                    rows="4"
                    value={proyecto.descripcion}
                    onChange={(e) =>
                        setProyecto({
                            ...proyecto,
                            descripcion: e.target.value
                        })
                    }
                />

                <select
                    className="w-full p-3 rounded bg-gray-700"
                    value={proyecto.estado}
                    onChange={(e) =>
                        setProyecto({
                            ...proyecto,
                            estado: e.target.value
                        })
                    }
                >

                    <option value="Pendiente">
                        Pendiente
                    </option>

                    <option value="En progreso">
                        En progreso
                    </option>

                    <option value="Finalizado">
                        Finalizado
                    </option>

                </select>

                <select
                    className="w-full p-3 rounded bg-gray-700"
                    value={proyecto.usuario_id}
                    onChange={(e) =>
                        setProyecto({
                            ...proyecto,
                            usuario_id: Number(e.target.value)
                        })
                    }
                    required
                >

                    <option value="">
                        Seleccione un Freelancer
                    </option>

                    {

                        usuarios.map((usuario) => (

                            <option
                                key={usuario.id}
                                value={usuario.id}
                            >

                                {usuario.nombre}

                            </option>

                        ))

                    }

                </select>

                <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 rounded-lg p-3 font-bold"
                >

                    Crear Proyecto

                </button>

            </form>

        </div>

    );

}