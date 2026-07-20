import axios from "axios";

const API = "http://127.0.0.1:8000";

const proyectosAdminService = {

    obtenerProyectos: async () => {

        const token = localStorage.getItem("token");

        const respuesta = await axios.get(

            `${API}/proyectos`,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        );

        return respuesta.data;

    },

    crearProyecto: async (proyecto) => {

        const token = localStorage.getItem("token");

        const respuesta = await axios.post(

            `${API}/proyectos`,

            proyecto,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        );

        return respuesta.data;

    },

    actualizarProyecto: async (id, proyecto) => {

        const token = localStorage.getItem("token");

        const respuesta = await axios.put(

            `${API}/proyectos/${id}`,

            proyecto,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        );

        return respuesta.data;

    },

    eliminarProyecto: async (id) => {

        const token = localStorage.getItem("token");

        await axios.delete(

            `${API}/proyectos/${id}`,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        );

    }

};

export default proyectosAdminService;