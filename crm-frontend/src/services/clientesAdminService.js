import axios from "axios";

const API = "http://127.0.0.1:8000";

const clientesAdminService = {

    obtenerClientes: async () => {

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

    crearCliente: async (cliente) => {

        const token = localStorage.getItem("token");

        const respuesta = await axios.post(

            `${API}/clientes`,

            cliente,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        );

        return respuesta.data;

    },
    actualizarCliente: async (id, cliente) => {

    const token = localStorage.getItem("token");

    const url = `${API}/clientes/${id}`;

    console.log("URL:", url);
    console.log("TOKEN:", token);
    console.log("CLIENTE:", cliente);

    const respuesta = await axios.put(
        url,
        cliente,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    console.log("RESPUESTA COMPLETA:", respuesta);

    return respuesta.data;

},

    eliminarCliente: async (id) => {

        const token = localStorage.getItem("token");

        await axios.delete(

            `${API}/clientes/${id}`,

            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }

        );

    }

};



export default clientesAdminService;