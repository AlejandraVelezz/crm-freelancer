import axios from "axios";

const API = "http://127.0.0.1:8000/ia";

const iaService = {

    async generarPlan(proyectoId) {

        const token = localStorage.getItem("token");

        const respuesta = await axios.post(

            `${API}/proyecto/${proyectoId}/generar-plan`,

            {},

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        return respuesta.data;

    }

};

export default iaService;