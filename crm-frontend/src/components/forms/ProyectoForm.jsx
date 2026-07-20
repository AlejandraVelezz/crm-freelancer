import { useEffect, useState } from "react";

import Boton from "../ui/Boton";

import catalogosService from "../../services/catalogosService";

function ProyectoForm({

    proyecto,

    onGuardar,

    onCancelar

}) {

    const [clientes, setClientes] = useState([]);

    const [freelancers, setFreelancers] = useState([]);

    const [formulario, setFormulario] = useState({

        nombre: "",

        descripcion: "",

        estado: "Pendiente",

        prioridad: "Media",

        presupuesto: 0,

        progreso: 0,

        fecha_entrega: "",

        cliente_id: "",

        freelancer_id: ""

    });

    useEffect(() => {

        cargarCatalogos();

    }, []);

    useEffect(() => {

        if (proyecto) {

            setFormulario({

                nombre: proyecto.nombre || "",

                descripcion: proyecto.descripcion || "",

                estado: proyecto.estado || "Pendiente",

                prioridad: proyecto.prioridad || "Media",

                presupuesto: proyecto.presupuesto || 0,

                progreso: proyecto.progreso || 0,

                fecha_entrega: proyecto.fecha_entrega || "",

                cliente_id: proyecto.cliente_id || "",

                freelancer_id: proyecto.freelancer_id || ""

            });

        }

    }, [proyecto]);

    async function cargarCatalogos() {

        const clientesBD = await catalogosService.obtenerClientes();

        const freelancersBD = await catalogosService.obtenerFreelancers();

        setClientes(clientesBD);

        setFreelancers(freelancersBD);

    }

    function cambiar(e) {

        setFormulario({

            ...formulario,

            [e.target.name]: e.target.value

        });

    }

    function guardar(e) {

        e.preventDefault();

        onGuardar({

            ...formulario,

            cliente_id: Number(formulario.cliente_id),

            freelancer_id: Number(formulario.freelancer_id),

            presupuesto: Number(formulario.presupuesto),

            progreso: Number(formulario.progreso)

        });

    }

    return (

        <form

            onSubmit={guardar}

            className="space-y-5"

        >

            <input

                name="nombre"

                value={formulario.nombre}

                onChange={cambiar}

                placeholder="Nombre del proyecto"

                className="w-full border rounded-lg p-3"

                required

            />

            <select

                name="cliente_id"

                value={formulario.cliente_id}

                onChange={cambiar}

                className="w-full border rounded-lg p-3"

                required

            >

                <option value="">Seleccione un cliente</option>

                {

                    clientes.map(cliente => (

                        <option

                            key={cliente.id}

                            value={cliente.id}

                        >

                            {cliente.nombre}

                        </option>

                    ))

                }

            </select>

            <select

                name="freelancer_id"

                value={formulario.freelancer_id}

                onChange={cambiar}

                className="w-full border rounded-lg p-3"

                required

            >

                <option value="">Seleccione un freelancer</option>

                {

                    freelancers.map(freelancer => (

                        <option

                            key={freelancer.id}

                            value={freelancer.id}

                        >

                            {freelancer.nombre}

                        </option>

                    ))

                }

            </select>

            <select

                name="estado"

                value={formulario.estado}

                onChange={cambiar}

                className="w-full border rounded-lg p-3"

            >

                <option>Pendiente</option>

                <option>En desarrollo</option>

                <option>En revisión</option>

                <option>Finalizado</option>

            </select>

            <select

                name="prioridad"

                value={formulario.prioridad}

                onChange={cambiar}

                className="w-full border rounded-lg p-3"

            >

                <option>Baja</option>

                <option>Media</option>

                <option>Alta</option>

                <option>Urgente</option>

            </select>

            <input

                type="number"

                name="presupuesto"

                value={formulario.presupuesto}

                onChange={cambiar}

                placeholder="Presupuesto"

                className="w-full border rounded-lg p-3"

            />

            <input

                type="date"

                name="fecha_entrega"

                value={formulario.fecha_entrega}

                onChange={cambiar}

                className="w-full border rounded-lg p-3"

            />

            <textarea

                name="descripcion"

                value={formulario.descripcion}

                onChange={cambiar}

                placeholder="Descripción"

                rows="4"

                className="w-full border rounded-lg p-3"

            />

            <div className="flex justify-end gap-3">

                <Boton

                    color="gray"

                    type="button"

                    onClick={onCancelar}

                >

                    Cancelar

                </Boton>

                <Boton

                    color="blue"

                    type="submit"

                >

                    Guardar

                </Boton>

            </div>

        </form>

    );

}

export default ProyectoForm;