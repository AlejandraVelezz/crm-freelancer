import axios from "axios";

const API = "http://127.0.0.1:8000";

const dashboardAdminService = {

    obtenerDashboard: async () => {

        const token = localStorage.getItem("token");

        const respuesta = await axios.get(

            `${API}/dashboard/admin`,

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        return respuesta.data;

    }

};

export default dashboardAdminService;