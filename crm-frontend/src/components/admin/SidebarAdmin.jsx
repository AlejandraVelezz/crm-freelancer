function SidebarAdmin({

    usuario,

    vista,

    setVista,

    cerrarSesion

}) {

    const menu = [

        { id: "dashboard", texto: "Dashboard", icono: "🏠" },
        { id: "clientes", texto: "Clientes", icono: "👥" },
        { id: "freelancers", texto: "Freelancers", icono: "👨‍💻" },
        { id: "proyectos", texto: "Proyectos", icono: "📂" },
        { id: "solicitudes", texto: "Solicitudes", icono: "📝" },
        { id: "tareas", texto: "Tareas", icono: "📋" },
        { id: "archivos", texto: "Archivos", icono: "📁" },
        { id: "mensajes", texto: "Mensajes", icono: "💬" },
        { id: "reportes", texto: "Reportes", icono: "📊" },
        { id: "configuracion", texto: "Configuración", icono: "⚙️" }

    ];

    return (

        <aside className="w-72 bg-slate-900 text-white flex flex-col shadow-xl">

            <div className="p-6 border-b border-slate-700">

                <h1 className="text-2xl font-bold text-blue-400">

                    CRM Freelancers

                </h1>

                <p className="mt-4 font-semibold">

                    {usuario?.nombre}

                </p>

                <p className="text-sm text-slate-400">

                    {usuario?.tipo_usuario}

                </p>

            </div>

            <nav className="flex-1 p-4 space-y-2">

                {

                    menu.map((item) => (

                        <button

                            key={item.id}

                            onClick={() => setVista(item.id)}

                            className={`

                                w-full

                                flex

                                items-center

                                gap-3

                                px-4

                                py-3

                                rounded-lg

                                transition-all

                                ${vista === item.id

                                    ? "bg-blue-600"

                                    : "hover:bg-slate-800"

                                }

                            `}

                        >

                            <span>{item.icono}</span>

                            <span>{item.texto}</span>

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

                        transition

                    "

                >

                    Cerrar sesión

                </button>

            </div>

        </aside>

    );

}

export default SidebarAdmin;