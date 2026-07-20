import { useState } from "react";

import useProyectosAdmin from "../../hooks/useProyectosAdmin";

import Buscador from "../../components/ui/Buscador";
import Tabla from "../../components/ui/Tabla";
import Boton from "../../components/ui/Boton";
import Modal from "../../components/ui/Modal";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import AccionesTabla from "../../components/ui/AccionesTabla";
import StatCard from "../../components/ui/StatCard";
import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";
import ProyectoForm from "../../components/forms/ProyectoForm";

function ProyectosAdmin() {
  const {
    proyectos,

    busqueda,

    setBusqueda,

    crearProyecto,

    actualizarProyecto,

    eliminarProyecto,

    estadisticas

} = useProyectosAdmin();

  const [modalAbierto, setModalAbierto] = useState(false);

  const [proyectoSeleccionado, setProyectoSeleccionado] = useState(null);

  const [confirmarEliminar, setConfirmarEliminar] = useState(false);

  function nuevoProyecto() {
    setProyectoSeleccionado(null);

    setModalAbierto(true);
  }

  function editarProyecto(proyecto) {
    setProyectoSeleccionado(proyecto);

    setModalAbierto(true);
  }

  function abrirConfirmacion(proyecto) {
    setProyectoSeleccionado(proyecto);

    setConfirmarEliminar(true);
  }

  async function confirmarEliminacion() {
    await eliminarProyecto(proyectoSeleccionado.id);

    setConfirmarEliminar(false);

    setProyectoSeleccionado(null);
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Gestión de Proyectos
          </h1>

          <p className="text-slate-500 mt-2">
            Administra todos los proyectos registrados.
          </p>
        </div>

        <Boton onClick={nuevoProyecto}>+ Nuevo Proyecto</Boton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <StatCard
          titulo="Total proyectos"
          valor={estadisticas.total}
          color="blue"
        />

        <StatCard
          titulo="Pendientes"
          valor={estadisticas.pendientes}
          color="yellow"
        />

        <StatCard
          titulo="En desarrollo"
          valor={estadisticas.desarrollo}
          color="green"
        />

        <StatCard titulo="Urgentes" valor={estadisticas.urgentes} color="red" />
      </div>

      <div className="mb-6">
        <Buscador
          value={busqueda}
          onChange={setBusqueda}
          placeholder="Buscar proyecto..."
        />
      </div>

      <Tabla
        columnas={[
          "Proyecto",
          "Cliente",
          "Freelancer",
          "Estado",
          "Prioridad",
          "Entrega",
          "Progreso",
          "Acciones",
        ]}
      >
        {proyectos.map((proyecto) => (
          <tr key={proyecto.id} className="hover:bg-slate-50 transition">
            <td className="p-4 font-medium">{proyecto.nombre}</td>

            <td className="p-4">{proyecto.cliente?.nombre}</td>

            <td className="p-4">
              {proyecto.freelancer?.nombre || "Sin asignar"}
            </td>

            <td className="p-4">
              <Badge estado={proyecto.estado} />
            </td>

            <td className="p-4">
              <Badge estado={proyecto.prioridad} />
            </td>

            <td className="p-4">{proyecto.fecha_entrega}</td>

            <td className="p-4 w-48">
              <ProgressBar porcentaje={proyecto.progreso} />
            </td>

            <td className="p-4">
              <AccionesTabla
                onEditar={() => editarProyecto(proyecto)}
                onEliminar={() => abrirConfirmacion(proyecto)}
              />
            </td>
          </tr>
        ))}
      </Tabla>

      <Modal
        abierto={modalAbierto}
        titulo={proyectoSeleccionado ? "Editar Proyecto" : "Nuevo Proyecto"}
        onClose={() => {
          setModalAbierto(false);

          setProyectoSeleccionado(null);
        }}
      >
        <ProyectoForm
          proyecto={proyectoSeleccionado}
          onCancelar={() => {
            setModalAbierto(false);

            setProyectoSeleccionado(null);
          }}
          onGuardar={async (datos) => {
            if (proyectoSeleccionado) {
              await actualizarProyecto(
                proyectoSeleccionado.id,

                datos,
              );
            } else {
              await crearProyecto(datos);
            }

            setModalAbierto(false);

            setProyectoSeleccionado(null);
          }}
        />
      </Modal>

      <ConfirmDialog
        abierto={confirmarEliminar}
        titulo="Eliminar proyecto"
        mensaje={`¿Desea eliminar el proyecto "${proyectoSeleccionado?.nombre}"?`}
        onCancelar={() => {
          setConfirmarEliminar(false);

          setProyectoSeleccionado(null);
        }}
        onConfirmar={confirmarEliminacion}
      />
    </div>
  );
}

export default ProyectosAdmin;
