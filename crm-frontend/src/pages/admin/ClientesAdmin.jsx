import { useState } from "react";

import useClientesAdmin from "../../hooks/useClientesAdmin";

import Buscador from "../../components/ui/Buscador";
import Tabla from "../../components/ui/Tabla";
import Boton from "../../components/ui/Boton";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import AccionesTabla from "../../components/ui/AccionesTabla";

import ClienteForm from "../../components/forms/ClienteForm";

function ClientesAdmin() {

    const {

        clientes,

        busqueda,

        setBusqueda,

        crearCliente,

        actualizarCliente,

        eliminarCliente

    } = useClientesAdmin();

    const [modalAbierto, setModalAbierto] = useState(false);

    const [clienteSeleccionado, setClienteSeleccionado] = useState(null);

    const [confirmarEliminar, setConfirmarEliminar] = useState(false);

    // ==========================================
    // NUEVO CLIENTE
    // ==========================================

    function nuevoCliente() {

        setClienteSeleccionado(null);

        setModalAbierto(true);

    }

    // ==========================================
    // EDITAR
    // ==========================================

    function editarCliente(cliente) {

        setClienteSeleccionado(cliente);

        setModalAbierto(true);

    }

    // ==========================================
    // ELIMINAR
    // ==========================================

    function abrirConfirmacion(cliente) {

        setClienteSeleccionado(cliente);

        setConfirmarEliminar(true);

    }

    async function confirmarEliminacion() {

        await eliminarCliente(clienteSeleccionado.id);

        setConfirmarEliminar(false);

        setClienteSeleccionado(null);

    }

    return (

        <div>

            {/* ========================================== */}
            {/* ENCABEZADO */}
            {/* ========================================== */}

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h1 className="text-3xl font-bold text-slate-800">

                        Gestión de Clientes

                    </h1>

                    <p className="text-slate-500 mt-2">

                        Administra los clientes registrados en el sistema.

                    </p>

                </div>

                <Boton onClick={nuevoCliente}>

                    + Nuevo Cliente

                </Boton>

            </div>

            {/* ========================================== */}
            {/* BUSCADOR */}
            {/* ========================================== */}

            <div className="mb-6">

                <Buscador

                    value={busqueda}

                    onChange={setBusqueda}

                    placeholder="Buscar por nombre, empresa o correo..."

                />

            </div>

            {/* ========================================== */}
            {/* TABLA */}
            {/* ========================================== */}

            <Tabla

                columnas={[

                    "Nombre",

                    "Empresa",

                    "Email",

                    "Teléfono",

                    "Acciones"

                ]}

            >

                {

                    clientes.map((cliente) => (

                        <tr

                            key={cliente.id}

                            className="hover:bg-slate-50 transition"

                        >

                            <td className="p-4 text-slate-700">

                                {cliente.nombre}

                            </td>

                            <td className="p-4 text-slate-700">

                                {cliente.empresa}

                            </td>

                            <td className="p-4 text-slate-700">

                                {cliente.email}

                            </td>

                            <td className="p-4 text-slate-700">

                                {cliente.telefono}

                            </td>

                            <td className="p-4">

                                <AccionesTabla

                                    onEditar={() => editarCliente(cliente)}

                                    onEliminar={() => abrirConfirmacion(cliente)}

                                />

                            </td>

                        </tr>

                    ))

                }

            </Tabla>

            {/* ========================================== */}
            {/* MODAL CREAR / EDITAR */}
            {/* ========================================== */}

            <Modal

                abierto={modalAbierto}

                titulo={

                    clienteSeleccionado

                        ? "Editar Cliente"

                        : "Nuevo Cliente"

                }

                onClose={() => {

                    setModalAbierto(false);

                    setClienteSeleccionado(null);

                }}

            >

                <ClienteForm

                    cliente={clienteSeleccionado}

                    onCancelar={() => {

                        setModalAbierto(false);

                        setClienteSeleccionado(null);

                    }}

                    onGuardar={async (datos) => {

    console.log("================================");
    console.log("Cliente seleccionado:", clienteSeleccionado);
    console.log("Datos:", datos);

    if (clienteSeleccionado) {

        console.log(">>> EDITANDO");

        await actualizarCliente(
            clienteSeleccionado.id,
            datos
        );

    } else {

        console.log(">>> CREANDO");

        await crearCliente(datos);

    }

    setModalAbierto(false);
    setClienteSeleccionado(null);

}}
                />

            </Modal>

            {/* ========================================== */}
            {/* CONFIRMAR ELIMINACIÓN */}
            {/* ========================================== */}

            <ConfirmDialog

                abierto={confirmarEliminar}

                titulo="Eliminar cliente"

                mensaje={`¿Está seguro de eliminar a ${clienteSeleccionado?.nombre}?`}

                onCancelar={() => {

                    setConfirmarEliminar(false);

                    setClienteSeleccionado(null);

                }}

                onConfirmar={confirmarEliminacion}

            />

        </div>

    );

}

export default ClientesAdmin;