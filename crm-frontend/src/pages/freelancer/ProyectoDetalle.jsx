import { useEffect, useState } from "react";

import proyectosFreelancerService from "../../services/proyectosFreelancerService";
import usePlanProyecto from "../../hooks/usePlanProyecto";

import ProyectoHeader from "../../components/proyectos/ProyectoHeader";
import ProyectoTabs from "../../components/proyectos/ProyectoTabs";
import ProyectoInfo from "../../components/proyectos/ProyectoInfo";
import ProyectoLista from "../../components/proyectos/ProyectoLista";
import ProyectoCronograma from "../../components/proyectos/ProyectoCronograma";
import ProyectoArchivos from "../../components/proyectos/ProyectoArchivos";
import ProyectoComentarios from "../../components/proyectos/ProyectoComentarios";
import ProyectoHistorial from "../../components/proyectos/ProyectoHistorial";
import ProyectoIA from "../../components/proyectos/ProyectoIA";
import ProyectoFacturacion from "../../components/proyectos/ProyectoFacturacion";

function ProyectoDetalle({ proyectoId, volver }) {

    const [proyecto, setProyecto] = useState(null);

    const [cargando, setCargando] = useState(true);

    const [tabActiva, setTabActiva] = useState("Información");

    const {

    tareas,

    cargando: cargandoPlan,

    recargar

            } = usePlanProyecto(proyecto?.id);

    useEffect(() => {

        async function cargarProyecto() {

            try {

                const datos =
                    await proyectosFreelancerService.obtenerProyecto(proyectoId);

                setProyecto(datos);

            } catch (error) {

                console.error(error);

            } finally {

                setCargando(false);

            }

        }

        cargarProyecto();

    }, [proyectoId]);

    if (cargando) {

        return <h2>Cargando proyecto...</h2>;

    }

    if (!proyecto) {

        return <h2>Proyecto no encontrado.</h2>;

    }

    return (

        <div className="space-y-8">

            <ProyectoHeader
                proyecto={proyecto}
                volver={volver}
            />

            <ProyectoTabs
                pestañaActiva={tabActiva}
                cambiarPestaña={setTabActiva}
            />

            {tabActiva === "Información" && (
                <ProyectoInfo proyecto={proyecto} />
            )}

            {tabActiva === "Tareas" && (
                <ProyectoLista proyecto={proyecto} />
            )}

            {tabActiva === "Cronograma" && (
                <ProyectoCronograma proyecto={proyecto} />
            )}

            {tabActiva === "Archivos" && (
                <ProyectoArchivos proyecto={proyecto} />
            )}

            {tabActiva === "Comentarios" && (
                <ProyectoComentarios proyecto={proyecto} />
            )}

            {tabActiva === "Historial" && (
                <ProyectoHistorial proyecto={proyecto} />
            )}

            {tabActiva === "IA" && (
                <ProyectoIA proyecto={proyecto} />
            )}

            {tabActiva === "Facturación" && (
                <ProyectoFacturacion proyecto={proyecto} />
            )}

        </div>

    );

}

export default ProyectoDetalle;