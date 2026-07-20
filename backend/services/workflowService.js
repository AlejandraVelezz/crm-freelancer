import axios from "axios";

const API = "http://127.0.0.1:8000/workflow";

function headers() {

    return {

        headers: {

            Authorization: `Bearer ${localStorage.getItem("token")}`

        }

    };

}

const workflowService = {

    async obtenerWorkflow(proyectoId) {

        const respuesta = await axios.get(

            `${API}/${proyectoId}`,

            headers()

        );

        return respuesta.data;

    }

};

export default workflowService;