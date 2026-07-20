import axios from "axios";

const API = "http://127.0.0.1:8000";

const freelancerService = {

    async obtenerMisProyectos() {

        const token = localStorage.getItem("token");

        const respuesta = await axios.get(

            `${API}/proyectos/mis-proyectos`,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        );

        return respuesta.data;
    },

    async iniciarProyecto(id){

    const token = localStorage.getItem("token");

    const res = await axios.post(

        `${API}/${id}/iniciar`,

        {},

        {
            headers:{
                Authorization:`Bearer ${token}`
            }
        }

    );

    return res.data;

},

    async enviarRevision(id) {

        const token = localStorage.getItem("token");

        const respuesta = await axios.patch(

            `${API}/proyectos/${id}/revision`,

            {},

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        );

        return respuesta.data;
    },

    async finalizarProyecto(id) {

        const token = localStorage.getItem("token");

        const respuesta = await axios.patch(

            `${API}/proyectos/${id}/finalizar`,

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




export default freelancerService;