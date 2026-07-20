import { useEffect, useState } from "react";

import workflowService from "../services/workflowService";

export default function useWorkflow(proyectoId) {

    const [workflow, setWorkflow] = useState(null);

    const [cargando, setCargando] = useState(true);

    async function cargar() {

        try {

            setCargando(true);

            const datos = await workflowService.obtenerWorkflow(

                proyectoId

            );

            setWorkflow(datos);

        }

        catch (error) {

            console.error(error);

        }

        finally {

            setCargando(false);

        }

    }

    useEffect(() => {

        if (proyectoId) {

            cargar();

        }

    }, [proyectoId]);

    return {

        workflow,

        cargando,

        recargar: cargar

    };

}