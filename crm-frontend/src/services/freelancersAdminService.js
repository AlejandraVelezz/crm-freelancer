import axios from "axios";

const API = "http://127.0.0.1:8000";

const freelancersAdminService = {

    obtenerFreelancers: async () => {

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

    },

    crearFreelancer: async (freelancer) => {

        const token = localStorage.getItem("token");

        const respuesta = await axios.post(

            `${API}/freelancers`,

            freelancer,

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        return respuesta.data;

    },

    actualizarFreelancer: async (id, freelancer) => {

        const token = localStorage.getItem("token");

        const respuesta = await axios.put(

            `${API}/freelancers/${id}`,

            freelancer,

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

        return respuesta.data;

    },

    eliminarFreelancer: async (id) => {

        const token = localStorage.getItem("token");

        await axios.delete(

            `${API}/freelancers/${id}`,

            {

                headers: {

                    Authorization: `Bearer ${token}`

                }

            }

        );

    }

};

export default freelancersAdminService;