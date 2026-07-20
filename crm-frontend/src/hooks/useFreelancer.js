import { useEffect, useMemo, useState } from "react";
import freelancerService from "../services/freelancerService";

function useFreelancer() {

    const [proyectos, setProyectos] = useState([]);

    const [cargando, setCargando] = useState(true);

    async function cargarProyectos() {

        try {

            setCargando(true);

            const datos = await freelancerService.obtenerMisProyectos();

            setProyectos(datos);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setCargando(false);

        }

    }

    async function iniciarProyecto(id) {

        await freelancerService.iniciarProyecto(id);

        await cargarProyectos();

    }

    async function enviarRevision(id) {

        await freelancerService.enviarRevision(id);

        await cargarProyectos();

    }

    async function finalizarProyecto(id) {

        await freelancerService.finalizarProyecto(id);

        await cargarProyectos();

    }

    const estadisticas = useMemo(() => {

        return {

            proyectos: proyectos.length,

            pendientes: proyectos.filter(

                p => p.estado === "Solicitado"

            ).length,

            desarrollo: proyectos.filter(

                p => p.estado === "En desarrollo"

            ).length,

            finalizados: proyectos.filter(

                p => p.estado === "Finalizado"

            ).length

        };

    }, [proyectos]);

    useEffect(() => {

        cargarProyectos();

    }, []);

    console.log("PROYECTOS:", proyectos);

    return {

        proyectos,

        cargando,

        estadisticas,

        iniciarProyecto,

        enviarRevision,

        finalizarProyecto,

        cargarProyectos

    };

}

export default useFreelancer;