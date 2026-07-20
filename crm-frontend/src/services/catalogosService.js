import axios from "axios";

const API = "http://127.0.0.1:8000";

const catalogosService = {

    async obtenerClientes() {

        const token = localStorage.getItem("token");

        const respuesta = await axios.get(

            `${API}/clientes`,

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        return respuesta.data;

    },

    async obtenerFreelancers() {

        const token = localStorage.getItem("token");

        const respuesta = await axios.get(

            `${API}/freelancers`,

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        return respuesta.data;

    }

};

export default catalogosService;