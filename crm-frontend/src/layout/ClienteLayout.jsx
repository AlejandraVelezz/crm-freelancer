import { useState } from "react";

import SidebarCliente from "../components/cliente/SidebarCliente";
import DashboardCliente from "../pages/cliente/DashboardCliente";
import MisProyectos from "../pages/cliente/MisProyectos";
import MisTareas from "../pages/cliente/MisTareas";

function ClienteLayout({ usuario, cerrarSesion }) {

    const [vista, setVista] = useState("dashboard");

    const renderVista = () => {

        switch (vista) {

            case "dashboard":
                return <DashboardCliente />;

            case "proyectos":
                return  <MisProyectos />;

            case "tareas":
                return <MisTareas />;
            case "archivos":
                return <h2 className="text-2xl font-bold">Archivos</h2>;

            case "mensajes":
                return <h2 className="text-2xl font-bold">Mensajes</h2>;

            case "solicitudes":
                return <h2 className="text-2xl font-bold">Solicitudes</h2>;

            case "perfil":
                return <h2 className="text-2xl font-bold">Mi perfil</h2>;

            default:
                return <DashboardCliente />;

        }

    };

    return (

        <div className="flex h-screen bg-slate-100">

            <SidebarCliente

                usuario={usuario}

                vista={vista}

                setVista={setVista}

                cerrarSesion={cerrarSesion}

            />

            <div className="flex-1 flex flex-col overflow-hidden">

                <header className="bg-white shadow-sm px-8 py-5">

    <h1 className="text-3xl font-bold text-slate-800">

        Portal del Cliente

    </h1>

    <p className="text-slate-500 mt-1">

        Bienvenido, {usuario?.nombre}

    </p>

</header>

                <main className="flex-1 overflow-y-auto p-8">

                    {renderVista()}

                </main>

            </div>

        </div>

    );

}

export default ClienteLayout;