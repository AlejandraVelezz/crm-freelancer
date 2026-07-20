import { useEffect, useMemo, useState } from "react";
import proyectosFreelancerService from "../services/proyectosFreelancerService";

export default function useProyectosFreelancer() {
  const [proyectos, setProyectos] = useState([]);
  const [cargando, setCargando] = useState(true);

  async function cargar() {
    try {
      setCargando(true);

      const datos = await proyectosFreelancerService.obtenerMisProyectos();

      console.log("========== DATOS RECIBIDOS ==========");
      console.log(datos);
      console.log("Cantidad:", datos.length);

      setProyectos(datos);
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  async function iniciarProyecto(id) {
    await proyectosFreelancerService.iniciarProyecto(id);

    await cargar();
  }

  async function enviarRevision(id) {
    await proyectosFreelancerService.enviarRevision(id);

    await cargar();
  }

  async function finalizarProyecto(id) {
    await proyectosFreelancerService.finalizarProyecto(id);

    await cargar();
  }

  const estadisticas = useMemo(() => {
    return {
      proyectos: proyectos.length,

      pendientes: proyectos.filter(
        (p) => p.estado === "Pendiente" || p.estado === "Solicitado",
      ).length,

      desarrollo: proyectos.filter((p) => p.estado === "En desarrollo").length,

      finalizados: proyectos.filter((p) => p.estado === "Finalizado").length,
    };
  }, [proyectos]);

  return {
    proyectos,

    cargando,

    estadisticas,

    iniciarProyecto,

    enviarRevision,

    finalizarProyecto,

    recargar: cargar,
  };
}
