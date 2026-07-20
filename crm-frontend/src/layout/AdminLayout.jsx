import { useState } from "react";

import SidebarAdmin from "../components/admin/SidebarAdmin";

import DashboardAdmin from "../pages/admin/DashboardAdmin";
import ClientesAdmin from "../pages/admin/ClientesAdmin";
import FreelancersAdmin from "../pages/admin/FreelancersAdmin";
import ProyectosAdmin from "../pages/admin/ProyectosAdmin";
import SolicitudesAdmin from "../pages/admin/SolicitudesAdmin";
import TareasAdmin from "../pages/admin/TareasAdmin";
import ArchivosAdmin from "../pages/admin/ArchivosAdmin";
import MensajesAdmin from "../pages/admin/MensajesAdmin";
import ReportesAdmin from "../pages/admin/ReportesAdmin";
import ConfiguracionAdmin from "../pages/admin/ConfiguracionAdmin";

function AdminLayout({ usuario, cerrarSesion }) {

    const [vista, setVista] = useState("dashboard");

    const renderVista = () => {

        switch (vista) {

            case "dashboard":
                return <DashboardAdmin />;

            case "clientes":
                return <ClientesAdmin />;

            case "freelancers":
                return <FreelancersAdmin />;

            case "proyectos":
                return <ProyectosAdmin />;

            case "solicitudes":
                return <SolicitudesAdmin />;

            case "tareas":
                return <TareasAdmin />;

            case "archivos":
                return <ArchivosAdmin />;

            case "mensajes":
                return <MensajesAdmin />;

            case "reportes":
                return <ReportesAdmin />;

            case "configuracion":
                return <ConfiguracionAdmin />;

            default:
                return <DashboardAdmin />;

        }

    };

    return (

        <div className="flex min-h-screen bg-slate-100">

            <SidebarAdmin

                usuario={usuario}

                vista={vista}

                setVista={setVista}

                cerrarSesion={cerrarSesion}

            />

            <div className="flex-1 flex flex-col overflow-hidden">

                <header className="bg-white shadow-sm px-8 py-5">

                    <h1 className="text-3xl font-bold text-slate-800">

                        Panel de Administración

                    </h1>

                    <p className="text-slate-500 mt-1">

                        Bienvenido, {usuario?.nombre}

                    </p>

                </header>

                <main className="flex-1 overflow-y-auto p-8 bg-slate-100">

                    {renderVista()}

                </main>

            </div>

        </div>

    );

}

export default AdminLayout;