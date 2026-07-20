import { useEffect, useState } from "react";

import dashboardAdminService from "../services/dashboardAdminService";

function useDashboardAdmin() {

    const [dashboard, setDashboard] = useState({

        clientes: 0,

        proyectos: 0,

        freelancers: 0,

        solicitudes: 0

    });

    useEffect(() => {

        async function cargarDashboard() {

            try {

                const datos = await dashboardAdminService.obtenerDashboard();

                setDashboard(datos);

            }

            catch (error) {

                console.error(error);

            }

        }

        cargarDashboard();

    }, []);

    return dashboard;

}

export default useDashboardAdmin;