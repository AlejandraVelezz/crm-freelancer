import { useEffect, useMemo, useState } from "react";
import proyectosAdminService from "../services/proyectosAdminService";

function useProyectosAdmin() {

    const [proyectos, setProyectos] = useState([]);

    const [busqueda, setBusqueda] = useState("");

    async function cargarProyectos() {

        try {

            const datos = await proyectosAdminService.obtenerProyectos();

            setProyectos(datos);

        }

        catch (error) {

            console.error(error);

        }

    }

    async function crearProyecto(proyecto) {

        await proyectosAdminService.crearProyecto(proyecto);

        await cargarProyectos();

    }

    async function actualizarProyecto(id, proyecto) {

        await proyectosAdminService.actualizarProyecto(id, proyecto);

        await cargarProyectos();

    }

    async function eliminarProyecto(id) {

        await proyectosAdminService.eliminarProyecto(id);

        await cargarProyectos();

    }

    useEffect(() => {

        cargarProyectos();

    }, []);

    const proyectosFiltrados = useMemo(() => {

        const texto = busqueda.toLowerCase();

        return proyectos.filter((proyecto) =>

            proyecto.nombre.toLowerCase().includes(texto)

            || (proyecto.estado || "").toLowerCase().includes(texto)

            || (proyecto.prioridad || "").toLowerCase().includes(texto)

        );

    }, [proyectos, busqueda]);


    const estadisticas = {

    total: proyectos.length,

    pendientes: proyectos.filter(

        p => p.estado === "Pendiente"

    ).length,

    desarrollo: proyectos.filter(

        p => p.estado === "En desarrollo"

    ).length,

    finalizados: proyectos.filter(

        p => p.estado === "Finalizado"

    ).length,

    urgentes: proyectos.filter(

        p => p.prioridad === "Urgente"

    ).length

};


    return {

        proyectos: proyectosFiltrados,

        busqueda,

        setBusqueda,

        crearProyecto,

        actualizarProyecto,

        eliminarProyecto,

        cargarProyectos,

        estadisticas


    };

}

export default useProyectosAdmin;