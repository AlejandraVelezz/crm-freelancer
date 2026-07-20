import axios from "axios";

const API = "http://127.0.0.1:8000";

const dashboardService = {

    obtenerDashboard: async () => {

        const token = localStorage.getItem("token");

        const respuesta = await axios.get(

            `${API}/dashboard/`,

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        return respuesta.data;

    }

};

export default dashboardService;