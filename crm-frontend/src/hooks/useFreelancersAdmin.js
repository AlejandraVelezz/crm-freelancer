import { useEffect, useMemo, useState } from "react";
import freelancersAdminService from "../services/freelancersAdminService";

function useFreelancersAdmin() {

    const [freelancers, setFreelancers] = useState([]);

    const [busqueda, setBusqueda] = useState("");

    async function cargarFreelancers() {

        try {

            const datos = await freelancersAdminService.obtenerFreelancers();

            setFreelancers(datos);

        } catch (error) {

            console.error(error);

        }

    }

    async function crearFreelancer(freelancer) {

        await freelancersAdminService.crearFreelancer(freelancer);

        await cargarFreelancers();

    }

    async function actualizarFreelancer(id, freelancer) {

        await freelancersAdminService.actualizarFreelancer(
            id,
            freelancer
        );

        await cargarFreelancers();

    }

    async function eliminarFreelancer(id) {

        await freelancersAdminService.eliminarFreelancer(id);

        await cargarFreelancers();

    }

    useEffect(() => {

        cargarFreelancers();

    }, []);

    const freelancersFiltrados = useMemo(() => {

        const texto = busqueda.toLowerCase();

        return freelancers.filter((freelancer) =>

            freelancer.nombre.toLowerCase().includes(texto) ||

            freelancer.email.toLowerCase().includes(texto) ||

            (freelancer.especialidad || "")
                .toLowerCase()
                .includes(texto)

        );

    }, [freelancers, busqueda]);

    return {

        freelancers: freelancersFiltrados,

        busqueda,

        setBusqueda,

        crearFreelancer,

        actualizarFreelancer,

        eliminarFreelancer,

        cargarFreelancers

    };

}

export default useFreelancersAdmin;