import axios from "axios";

const API = "http://127.0.0.1:8000";

function authHeaders() {
    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    };
}

const workflowService = {

    async obtenerWorkflow(proyectoId) {

        const { data } = await axios.get(
            `${API}/plan/${proyectoId}`,
            authHeaders()
        );

        return data;
    },

    async completarTarea(tareaId) {

        const { data } = await axios.patch(
            `${API}/plan/${tareaId}/completar`,
            {},
            authHeaders()
        );

        return data;
    }

};

export default workflowService;