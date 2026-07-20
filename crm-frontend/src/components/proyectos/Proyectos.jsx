import { useRef, useState } from "react";

import ProyectoForm from "./ProyectoForm";
import ProyectoLista from "./ProyectoLista";
import Tareas from "../tareas/Tareas";

export default function Proyectos() {

    const usuario = JSON.parse(localStorage.getItem("usuario"));

    const rol = usuario?.rol;

    const recargar = useRef(null);

    const [actualizar, setActualizar] = useState(0);
    const [proyectoSeleccionado, setProyectoSeleccionado] = useState(null);

    function recargarLista() {

        setActualizar((v) => v + 1);

        if (recargar.current) {
            recargar.current();
        }

    }

    function abrirTareas(proyecto) {

        setProyectoSeleccionado(proyecto);

    }

    return (

        <div className="space-y-6">

            {

                proyectoSeleccionado ? (

                    <Tareas
                        proyecto={proyectoSeleccionado}
                        volver={() => setProyectoSeleccionado(null)}
                    />

                ) : (

                    <>

                        {(rol === "Administrador" || rol === "Cliente") && (

                            <ProyectoForm
                                recargarProyectos={recargarLista}
                            />

                        )}

                        <ProyectoLista
                            actualizar={actualizar}
                            onRecargar={recargar}
                            abrirTareas={abrirTareas}
                        />

                    </>

                )

            }

        </div>

    );

}