function SidebarAdmin({

    usuario,

    vista,

    setVista,

    cerrarSesion

}) {

    const menu = [

        {
            id: "dashboard",
            texto: "🏠 Dashboard"
        },

        {
            id: "clientes",
            texto: "👥 Clientes"
        },

        {
            id: "freelancers",
            texto: "👨‍💻 Freelancers"
        },

        {
            id: "proyectos",
            texto: "📂 Proyectos"
        },

        {
            id: "solicitudes",
            texto: "📝 Solicitudes"
        },

        {
            id: "tareas",
            texto: "📋 Tareas"
        },

        {
            id: "archivos",
            texto: "📁 Archivos"
        },

        {
            id: "mensajes",
            texto: "💬 Mensajes"
        },

        {
            id: "reportes",
            texto: "📊 Reportes"
        },

        {
            id: "configuracion",
            texto: "⚙ Configuración"
        }

    ];

    return (

        <aside className="w-72 bg-slate-900 text-white flex flex-col">

            <div className="p-6 border-b border-slate-700">

                <h1 className="text-3xl font-bold text-blue-400">

                    CRM Freelancers

                </h1>

                <p className="mt-3 text-slate-300">

                    {usuario?.nombre}

                </p>

                <p className="text-slate-500">

                    {usuario?.tipo_usuario}

                </p>

            </div>

            <nav className="flex-1 p-4">

                {

                    menu.map((item) => (

                        <button

                            key={item.id}

                            onClick={() => setVista(item.id)}

                            className={`

                                w-full
                                text-left
                                px-4
                                py-3
                                rounded-lg
                                mb-2
                                transition

                                ${vista === item.id

                                    ? "bg-blue-600"

                                    : "hover:bg-slate-800"

                                }

                            `}

                        >

                            {item.texto}

                        </button>

                    ))

                }

            </nav>

            <div className="p-4 border-t border-slate-700">

                <button

                    onClick={cerrarSesion}

                    className="

                        w-full

                        bg-red-600

                        hover:bg-red-700

                        rounded-lg

                        py-3

                        font-semibold

                    "

                >

                    Cerrar sesión

                </button>

            </div>

        </aside>

    );

}

export default SidebarAdmin;