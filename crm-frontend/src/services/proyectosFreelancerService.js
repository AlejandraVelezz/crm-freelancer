import axios from "axios";

const API = "http://127.0.0.1:8000/proyectos";

function headers() {

    return {

        headers: {

            Authorization: `Bearer ${localStorage.getItem("token")}`

        }

    };

}

const proyectosFreelancerService = {

    // ==========================
    // Obtener mis proyectos
    // ==========================

    async obtenerMisProyectos() {

        const respuesta = await axios.get(

            `${API}/mis-proyectos`,

            headers()

        );

        return respuesta.data;

    },

    // ==========================
    // Iniciar proyecto
    // ==========================

    async iniciarProyecto(id) {

        const respuesta = await axios.patch(

            `${API}/${id}/iniciar`,

            {},

            headers()

        );

        return respuesta.data;

    },

    // ==========================
    // Enviar a revisión
    // ==========================

    async enviarRevision(id) {

        const respuesta = await axios.patch(

            `${API}/${id}/revision`,

            {},

            headers()

        );

        return respuesta.data;

    },

    // ==========================
    // Finalizar proyecto
    // ==========================

    async finalizarProyecto(id) {

        const respuesta = await axios.patch(

            `${API}/${id}/finalizar`,

            {},

            headers()

        );

        return respuesta.data;

    },


    // ==========================
// Obtener un proyecto
// ==========================

    async obtenerProyecto(id) {

    const respuesta = await axios.get(

        `${API}/${id}`,

        headers()

    );

    return respuesta.data;

},

// ==========================
// Obtener plan de trabajo IA
// ==========================

async obtenerPlanTrabajo(proyectoId) {

    const respuesta = await axios.get(

        `${API}/${proyectoId}/plan`,

        headers()

    );

    return respuesta.data;

},

// ==========================
// Completar tarea
// ==========================

async completarTarea(tareaId) {

    const respuesta = await axios.patch(

        `${API}/proyecto-tareas/${tareaId}/completar`,

        {},

        headers()

    );

    return respuesta.data;

},
}
;



export default proyectosFreelancerService;