import { useEffect, useMemo, useState } from "react";
import clientesAdminService from "../services/clientesAdminService";

function useClientesAdmin() {

    const [clientes, setClientes] = useState([]);
    const [busqueda, setBusqueda] = useState("");

    async function cargarClientes() {

        try {

            const datos = await clientesAdminService.obtenerClientes();

            setClientes(datos);

        } catch (error) {

            console.error(error);

        }

    }

    async function crearCliente(cliente) {

        await clientesAdminService.crearCliente(cliente);

        await cargarClientes();

    }

    async function actualizarCliente(id, cliente) {

    try {

        console.log("Actualizando cliente...", id, cliente);

        const respuesta = await clientesAdminService.actualizarCliente(id, cliente);

        console.log("Respuesta:", respuesta);

        await cargarClientes();

    } catch (error) {

        console.error("ERROR ACTUALIZANDO");

        console.error(error);

        console.error(error.response);

        console.error(error.response?.data);

    }

}

    async function eliminarCliente(id) {

        await clientesAdminService.eliminarCliente(id);

        await cargarClientes();

    }

    useEffect(() => {

        cargarClientes();

    }, []);

    const clientesFiltrados = useMemo(() => {

        const texto = busqueda.toLowerCase();

        return clientes.filter((cliente) =>

            cliente.nombre.toLowerCase().includes(texto) ||

            (cliente.empresa || "").toLowerCase().includes(texto) ||

            cliente.email.toLowerCase().includes(texto)

        );

    }, [clientes, busqueda]);

    return {

        clientes: clientesFiltrados,

        busqueda,

        setBusqueda,

        cargarClientes,

        crearCliente,

        actualizarCliente,

        eliminarCliente

    };

}

export default useClientesAdmin;