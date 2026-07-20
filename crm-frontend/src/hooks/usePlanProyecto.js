import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8000";

export default function usePlanProyecto(proyectoId) {

    const [tareas, setTareas] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {

        if (!proyectoId) return;

        cargarPlan();

    }, [proyectoId]);

    async function cargarPlan() {

        try {

            const token = localStorage.getItem("token");

            const { data } = await axios.get(

                `${API}/proyectos/${proyectoId}/plan`,

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );

            setTareas(data);

        } catch (error) {

            console.error(error);

        } finally {

            setCargando(false);

        }

    }

    return {

        tareas,

        cargando,

        recargar: cargarPlan

    };

}