import { useState } from "react";

import DashboardFreelancer from "../pages/freelancer/DashboardFreelancer";
import ProyectoDetalle from "../pages/freelancer/ProyectoDetalle";

import Boton from "../components/ui/Boton";

function FreelancerLayout({ usuario, cerrarSesion }) {

    const [proyectoSeleccionado, setProyectoSeleccionado] = useState(null);

    function abrirProyecto(id) {

        setProyectoSeleccionado(proyecto);

    }

    function volverDashboard() {

        setProyectoSeleccionado(null);

    }

    return (

        <div className="min-h-screen bg-slate-100">

            <header className="bg-white border-b shadow-sm px-8 py-5 flex justify-between items-center">

                <div>

                    <h1 className="text-3xl font-bold text-slate-800">

                        Panel Freelancer

                    </h1>

                    <p className="text-slate-500 mt-1">

                        Bienvenido, {usuario.nombre}

                    </p>

                </div>

                <Boton
                    variant="danger"
                    onClick={cerrarSesion}
                >

                    Cerrar sesión

                </Boton>

            </header>

            <main className="p-8">

                {

                    proyectoSeleccionado === null

                    ?

                    <DashboardFreelancer
                        abrirProyecto={abrirProyecto}
                    />

                    :

                    <ProyectoDetalle
                        proyecto={proyectoSeleccionado}
                        volver={volverDashboard}
                    />

                }

            </main>

        </div>

    );

}

export default FreelancerLayout;