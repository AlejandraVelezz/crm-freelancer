import { useState } from "react";

import ProyectoHeader from "../../components/proyectos/ProyectoHeader";
import ProyectoTabs from "../../components/proyectos/ProyectoTabs";
import ProyectoInfo from "../../components/proyectos/ProyectoInfo";
import ProyectoLista from "../../components/proyectos/ProyectoLista";

function ProyectoDetalle({ proyectoId, volver }) {
  // Temporal
  // En el siguiente sprint estos datos vendrán del backend.

  const proyecto = {
    id: proyectoId,

    nombre: "Sistema de Inventario",

    cliente: "Distribuidora ABC",

    freelancer: "Juan Pérez",

    descripcion:
      "Sistema web para la gestión de inventario, ventas y facturación.",

    estado: "En desarrollo",

    prioridad: "Alta",

    fechaInicio: "15/07/2026",

    fechaEntrega: "30/08/2026",

    presupuesto: "2.500.000",

    progreso: 45,
  };

  const [pestañaActiva, setPestañaActiva] = useState("Información");

  return (
    <div className="space-y-8">
      <ProyectoHeader proyecto={proyecto} volver={volver} />

      <ProyectoTabs
        pestañaActiva={pestañaActiva}
        cambiarPestaña={setPestañaActiva}
      />

      {pestañaActiva === "Información" && <ProyectoInfo proyecto={proyecto} />}

      {pestañaActiva === "Tareas" && <ProyectoLista />}
    </div>
  );
}

export default ProyectoDetalle;
