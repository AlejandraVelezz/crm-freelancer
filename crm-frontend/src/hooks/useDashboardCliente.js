import { useEffect, useState } from "react";

import dashboardService from "../services/dashboardService";

function useDashboardCliente() {

    const [dashboard, setDashboard] = useState({

        resumen: {

            proyectos: 0,
            tareas: 0,
            archivos: 0,
            mensajes: 0

        },

        proyectoActivo: null,

        actividad: [],

        freelancer: null,

        proximasEntregas: []

    });

    useEffect(() => {

        async function cargarDashboard() {

            try {

                const datos = await dashboardService.obtenerDashboard();

                setDashboard(datos);

            }

            catch (error) {

                console.error(error);

            }

        }

        cargarDashboard();

    }, []);

    return {

        resumen: dashboard.resumen,

        proyecto: dashboard.proyectoActivo,

        actividad: dashboard.actividad,

        freelancer: dashboard.freelancer,

        proximasEntregas: dashboard.proximasEntregas

    };

}

export default useDashboardCliente;