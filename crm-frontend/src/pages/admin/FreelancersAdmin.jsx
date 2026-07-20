import { useState } from "react";

import useFreelancersAdmin from "../../hooks/useFreelancersAdmin";

import Buscador from "../../components/ui/Buscador";
import Tabla from "../../components/ui/Tabla";
import Boton from "../../components/ui/Boton";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import AccionesTabla from "../../components/ui/AccionesTabla";

import FreelancerForm from "../../components/forms/FreelancerForm";

function FreelancersAdmin() {

    const {

        freelancers,

        busqueda,

        setBusqueda,

        crearFreelancer,

        actualizarFreelancer,

        eliminarFreelancer

    } = useFreelancersAdmin();

    const [modalAbierto, setModalAbierto] = useState(false);
    const [freelancerSeleccionado, setFreelancerSeleccionado] = useState(null);
    const [confirmarEliminar, setConfirmarEliminar] = useState(false);

    function nuevoFreelancer() {

        setFreelancerSeleccionado(null);
        setModalAbierto(true);

    }

    function editarFreelancer(freelancer) {

        setFreelancerSeleccionado(freelancer);
        setModalAbierto(true);

    }

    function abrirConfirmacion(freelancer) {

        setFreelancerSeleccionado(freelancer);
        setConfirmarEliminar(true);

    }

    async function confirmarEliminacion() {

        await eliminarFreelancer(freelancerSeleccionado.id);

        setConfirmarEliminar(false);
        setFreelancerSeleccionado(null);

    }

    return (

        <div>

            <div className="flex justify-between items-center mb-6">

                <div>

                    <h1 className="text-3xl font-bold text-slate-800">

                        Gestión de Freelancers

                    </h1>

                    <p className="text-slate-500 mt-2">

                        Administra los freelancers registrados.

                    </p>

                </div>

                <Boton onClick={nuevoFreelancer}>

                    + Nuevo Freelancer

                </Boton>

            </div>

            <div className="mb-6">

                <Buscador

                    value={busqueda}

                    onChange={setBusqueda}

                    placeholder="Buscar por nombre, correo o especialidad..."

                />

            </div>

            <Tabla

                columnas={[

                    "Nombre",
                    "Especialidad",
                    "Experiencia",
                    "Estado",
                    "Acciones"

                ]}

            >

                {

                    freelancers.map((freelancer) => (

                        <tr
                            key={freelancer.id}
                            className="hover:bg-slate-50 transition"
                        >

                            <td className="p-4 text-slate-700">

                                {freelancer.nombre}

                            </td>

                            <td className="p-4 text-slate-700">

                                {freelancer.especialidad}

                            </td>

                            <td className="p-4 text-slate-700">

                                {freelancer.experiencia} años

                            </td>

                            <td className="p-4 text-slate-700">

                                {freelancer.estado}

                            </td>

                            <td className="p-4">

                                <AccionesTabla

                                    onEditar={() => editarFreelancer(freelancer)}

                                    onEliminar={() => abrirConfirmacion(freelancer)}

                                />

                            </td>

                        </tr>

                    ))

                }

            </Tabla>

            <Modal

                abierto={modalAbierto}

                titulo={
                    freelancerSeleccionado
                        ? "Editar Freelancer"
                        : "Nuevo Freelancer"
                }

                onClose={() => {

                    setModalAbierto(false);
                    setFreelancerSeleccionado(null);

                }}

            >

                <FreelancerForm

                    freelancer={freelancerSeleccionado}

                    onCancelar={() => {

                        setModalAbierto(false);
                        setFreelancerSeleccionado(null);

                    }}

                    onGuardar={async (datos) => {

                        if (freelancerSeleccionado) {

                            await actualizarFreelancer(
                                freelancerSeleccionado.id,
                                datos
                            );

                        } else {

                            await crearFreelancer(datos);

                        }

                        setModalAbierto(false);
                        setFreelancerSeleccionado(null);

                    }}

                />

            </Modal>

            <ConfirmDialog

                abierto={confirmarEliminar}

                titulo="Eliminar Freelancer"

                mensaje={`¿Está seguro de eliminar a ${freelancerSeleccionado?.nombre}?`}

                onCancelar={() => {

                    setConfirmarEliminar(false);
                    setFreelancerSeleccionado(null);

                }}

                onConfirmar={confirmarEliminacion}

            />

        </div>

    );

}

export default FreelancersAdmin;