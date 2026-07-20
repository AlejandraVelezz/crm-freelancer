import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

export default function TareaForm() {

    const token = localStorage.getItem("token");

    const [titulo, setTitulo] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [estado, setEstado] = useState("Pendiente");

    const [proyectos, setProyectos] = useState([]);
    const [usuarios, setUsuarios] = useState([]);

    const [proyectoId, setProyectoId] = useState("");
    const [usuarioId, setUsuarioId] = useState("");

    useEffect(() => {
        cargarProyectos();
        cargarUsuarios();
    }, []);

    async function cargarProyectos() {

        const res = await axios.get(
            API + "/proyectos/",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setProyectos(res.data);
    }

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

    async function crearTarea(e) {

        e.preventDefault();

        await axios.post(
            API + "/tareas/",
            {
                titulo,
                descripcion,
                estado,
                proyecto_id: proyectoId,
                usuario_id: usuarioId
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        alert("Tarea creada");

        setTitulo("");
        setDescripcion("");
    }

    return (

        <form onSubmit={crearTarea}>

            <h2>Nueva tarea</h2>

            <input
                placeholder="Título"
                value={titulo}
                onChange={(e)=>setTitulo(e.target.value)}
            />

            <textarea
                placeholder="Descripción"
                value={descripcion}
                onChange={(e)=>setDescripcion(e.target.value)}
            />

            <select
                value={estado}
                onChange={(e)=>setEstado(e.target.value)}
            >
                <option>Pendiente</option>
                <option>En progreso</option>
                <option>Finalizada</option>
            </select>

            <select
                value={proyectoId}
                onChange={(e)=>setProyectoId(e.target.value)}
            >

                <option value="">Proyecto</option>

                {
                    proyectos.map(p=>(
                        <option
                            key={p.id}
                            value={p.id}
                        >
                            {p.nombre}
                        </option>
                    ))
                }

            </select>

            <select
                value={usuarioId}
                onChange={(e)=>setUsuarioId(e.target.value)}
            >

                <option value="">Responsable</option>

                {
                    usuarios.map(u=>(
                        <option
                            key={u.id}
                            value={u.id}
                        >
                            {u.nombre}
                        </option>
                    ))
                }

            </select>

            <button type="submit">
                Crear tarea
            </button>

        </form>

    );

}