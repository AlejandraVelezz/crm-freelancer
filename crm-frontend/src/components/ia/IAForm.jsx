import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

export default function IAForm({ setCorreo }) {

    const token = localStorage.getItem("token");

    const [clientes, setClientes] = useState([]);
    const [proyectos, setProyectos] = useState([]);

    const [cliente, setCliente] = useState("");
    const [proyecto, setProyecto] = useState("");

    const [tipoCorreo, setTipoCorreo] = useState("Seguimiento");

    const [asunto, setAsunto] = useState("");

    const [objetivo, setObjetivo] = useState("");

    const [tono, setTono] = useState("Profesional");

    const [longitud, setLongitud] = useState("Media");

    const [cargando, setCargando] = useState(false);

    useEffect(() => {

        cargarClientes();

    }, []);

    async function cargarClientes() {

        try {

            const res = await axios.get(

                API + "/clientes/",

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setClientes(res.data);

        }

        catch (error) {

            console.log(error);

        }

    }

    async function cargarProyectos(clienteId) {

        if (!clienteId) {

            setProyectos([]);
            return;

        }

        try {

            const res = await axios.get(

                API + "/proyectos/cliente/" + clienteId,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setProyectos(res.data);

        }

        catch (error) {

            console.log(error);

        }

    }

    async function generarCorreo() {

        if (!cliente) {

            alert("Seleccione un cliente.");

            return;

        }

        if (!proyecto) {

            alert("Seleccione un proyecto.");

            return;

        }

        if (asunto.trim() === "") {

            alert("Ingrese un asunto.");

            return;

        }

        if (objetivo.trim() === "") {

            alert("Ingrese el objetivo.");

            return;

        }

        try {

            setCargando(true);

            const res = await axios.post(

                API + "/ia/generar",

                {

                    cliente_id: Number(cliente),

                    proyecto_id: Number(proyecto),

                    tipo_correo: tipoCorreo,

                    asunto,

                    objetivo,

                    tono,

                    longitud

                },

                {

                    headers: {

                        Authorization: `Bearer ${token}`

                    }

                }

            );

            setCorreo(res.data.correo);

        }

        catch (error) {

            console.log(error);

            alert("Error al generar el correo.");

        }

        finally {

            setCargando(false);

        }

    }

    return (

        <div className="bg-gray-800 rounded-lg p-6 space-y-5">

            <h2 className="text-3xl font-bold">

                🤖 Generador de Correos IA

            </h2>

            <select

                value={cliente}

                onChange={(e) => {

                    setCliente(e.target.value);

                    setProyecto("");

                    cargarProyectos(e.target.value);

                }}

                className="w-full p-3 rounded bg-gray-700"

            >

                <option value="">

                    Seleccione un cliente

                </option>

                {

                    clientes.map((c) => (

                        <option
                            key={c.id}
                            value={c.id}
                        >

                            {c.nombre}

                        </option>

                    ))

                }

            </select>

            <select

                value={proyecto}

                onChange={(e) => setProyecto(e.target.value)}

                className="w-full p-3 rounded bg-gray-700"

            >

                <option value="">

                    Seleccione un proyecto

                </option>

                {

                    proyectos.map((p) => (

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

                value={tipoCorreo}

                onChange={(e) => setTipoCorreo(e.target.value)}

                className="w-full p-3 rounded bg-gray-700"

            >

                <option>Seguimiento</option>

                <option>Bienvenida</option>

                <option>Entrega</option>

                <option>Recordatorio</option>

                <option>Reunión</option>

                <option>Propuesta Comercial</option>

                <option>Soporte</option>

            </select>

            <input

                value={asunto}

                onChange={(e) => setAsunto(e.target.value)}

                placeholder="Asunto"

                className="w-full p-3 rounded bg-gray-700"

            />

            <textarea

                rows={5}

                value={objetivo}

                onChange={(e) => setObjetivo(e.target.value)}

                placeholder="¿Qué deseas comunicar al cliente?"

                className="w-full p-3 rounded bg-gray-700"

            />

            <div className="grid grid-cols-2 gap-4">

                <select

                    value={tono}

                    onChange={(e) => setTono(e.target.value)}

                    className="p-3 rounded bg-gray-700"

                >

                    <option>Profesional</option>

                    <option>Formal</option>

                    <option>Amigable</option>

                    <option>Persuasivo</option>

                </select>

                <select

                    value={longitud}

                    onChange={(e) => setLongitud(e.target.value)}

                    className="p-3 rounded bg-gray-700"

                >

                    <option>Corta</option>

                    <option>Media</option>

                    <option>Larga</option>

                </select>

            </div>

            <button

                onClick={generarCorreo}

                disabled={cargando}

                className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-bold text-lg"

            >

                {

                    cargando

                        ? "Generando correo..."

                        : "🤖 Generar correo"

                }

            </button>

        </div>

    );

}