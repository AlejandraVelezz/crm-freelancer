import useDashboardAdmin from "../../hooks/useDashboardAdmin";

import Card from "../../components/ui/Card";

function DashboardAdmin() {

    const dashboard = useDashboardAdmin();


    return (

        <div className="space-y-8">

            {/* ========================= */}
            {/* TARJETAS */}
            {/* ========================= */}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

    <Card
        titulo="Clientes"
        valor={dashboard.clientes}
        icono="👥"
    />

    <Card
        titulo="Proyectos"
        valor={dashboard.proyectos}
        icono="📂"
    />

    <Card
        titulo="Freelancers"
        valor={dashboard.freelancers}
        icono="👨‍💻"
    />

    <Card
        titulo="Solicitudes"
        valor={dashboard.solicitudes}
        icono="📝"
    />

</div>

            {/* ========================= */}
            {/* TABLAS */}
            {/* ========================= */}

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                <div className="bg-white rounded-xl shadow">

                    <div className="border-b px-6 py-4">

                        <h2 className="text-xl font-semibold">

                            Últimas solicitudes

                        </h2>

                    </div>

                    <div className="p-6 text-slate-500">

                        No hay solicitudes registradas.

                    </div>

                </div>

                <div className="bg-white rounded-xl shadow">

                    <div className="border-b px-6 py-4">

                        <h2 className="text-xl font-semibold">

                            Próximas entregas

                        </h2>

                    </div>

                    <div className="p-6 text-slate-500">

                        No hay entregas programadas.

                    </div>

                </div>

            </div>

            {/* ========================= */}
            {/* ACTIVIDAD */}
            {/* ========================= */}

            <div className="bg-white rounded-xl shadow">

                <div className="border-b px-6 py-4">

                    <h2 className="text-xl font-semibold">

                        Actividad reciente

                    </h2>

                </div>

                <div className="p-6 text-slate-500">

                    Sin actividad reciente.

                </div>

            </div>

        </div>

    );

}

export default DashboardAdmin;