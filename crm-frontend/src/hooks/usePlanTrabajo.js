import { useEffect, useState } from "react";
import proyectosFreelancerService
from "../services/proyectosFreelancerService";

function agruparPorFase(tareas) {

    const fases = {};

    tareas.forEach((tarea) => {

        if (!fases[tarea.fase]) {

            fases[tarea.fase] = [];

        }

        fases[tarea.fase].push(tarea);

    });

    return fases;

}

export default function usePlanTrabajo(proyectoId) {

    const [fases, setFases] = useState({});

    const [cargando, setCargando] = useState(true);

    async function cargar() {

        try {

            setCargando(true);

            const tareas =
                await proyectosFreelancerService.obtenerPlanTrabajo(
                    proyectoId
                );

            setFases(
                agruparPorFase(tareas)
            );

        } finally {

            setCargando(false);

        }

    }

    useEffect(() => {

        if (!proyectoId) return;

        cargar();

    }, [proyectoId]);

    async function completarTarea(tareaId) {

        await proyectosFreelancerService.completarTarea(tareaId);

        await cargar();

    }

    return {

        fases,

        cargando,

        completarTarea,

        recargar: cargar

    };

}