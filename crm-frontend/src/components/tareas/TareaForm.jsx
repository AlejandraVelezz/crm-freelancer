import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

export default function TareaForm({

    proyecto,
    recargar,
    tareaEditar,
    limpiarEdicion

}) {

    const token = localStorage.getItem("token");

    const [usuarios, setUsuarios] = useState([]);

    const [titulo, setTitulo] = useState("");

    const [descripcion, setDescripcion] = useState("");

    const [estado, setEstado] = useState("Pendiente");

    const [usuario, setUsuario] = useState("");

    useEffect(() => {

    if (tareaEditar) {

        setTitulo(tareaEditar.titulo);

        setDescripcion(tareaEditar.descripcion);

        setEstado(tareaEditar.estado);

        setUsuario(tareaEditar.usuario_id);

    }

}, [tareaEditar]);

    useEffect(() => {

        cargarUsuarios();

    }, []);

    async function cargarUsuarios() {

        const res = await axios.get(

            API + "/usuarios",

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        );

        setUsuarios(res.data);

    }

    async function guardar(e) {

        e.preventDefault();

        if (tareaEditar) {

    await axios.put(

        API + "/tareas/" + tareaEditar.id,

        {

            titulo,

            descripcion,

            estado,

            proyecto_id: proyecto.id,

            usuario_id: usuario

        },

        {

            headers: {

                Authorization: `Bearer ${token}`

            }

        }

    );

    alert("Tarea actualizada.");

    limpiarEdicion();

}

else {

    await axios.post(

        API + "/tareas/",

        {

            titulo,

            descripcion,

            estado,

            proyecto_id: proyecto.id,

            usuario_id: usuario

        },

        {

            headers: {

                Authorization: `Bearer ${token}`

            }

        }

    );

    alert("Tarea creada.");

}

        recargar();

        setTitulo("");
        setDescripcion("");
        setEstado("Pendiente");
        setUsuario("");

    }

    return (

        <form
            onSubmit={guardar}
            className="bg-gray-800 rounded-lg p-6 space-y-4"
        >

            <h2 className="text-2xl font-bold">

                Nueva tarea

            </h2>

            <input
                className="w-full p-2 rounded bg-gray-700"
                placeholder="Título"
                value={titulo}
                onChange={(e)=>setTitulo(e.target.value)}
            />

            <textarea
                className="w-full p-2 rounded bg-gray-700"
                placeholder="Descripción"
                value={descripcion}
                onChange={(e)=>setDescripcion(e.target.value)}
            />

            <select
                className="w-full p-2 rounded bg-gray-700"
                value={estado}
                onChange={(e)=>setEstado(e.target.value)}
            >

                <option>Pendiente</option>

                <option>En proceso</option>

                <option>Finalizada</option>

            </select>

            <select
                className="w-full p-2 rounded bg-gray-700"
                value={usuario}
                onChange={(e)=>setUsuario(e.target.value)}
            >

                <option value="">

                    Seleccione responsable

                </option>

                {

                    usuarios.map((u)=>(

                        <option
                            key={u.id}
                            value={u.id}
                        >

                            {u.nombre}

                        </option>

                    ))

                }

            </select>

           <button
    className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded font-bold"
>

    {tareaEditar ? "Actualizar tarea" : "Crear tarea"}

</button>
        </form>

    );

}