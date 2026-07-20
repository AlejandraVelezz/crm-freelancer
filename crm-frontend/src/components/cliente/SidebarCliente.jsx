import {
    LayoutDashboard,
    FolderKanban,
    CheckSquare,
    FolderOpen,
    MessageSquare,
    FilePlus,
    User,
    LogOut
} from "lucide-react";

function SidebarCliente({

    usuario,

    vista,

    setVista,

    cerrarSesion

}) {

    const menu = [

        {
            id: "dashboard",
            texto: "Dashboard",
            icono: LayoutDashboard
        },

        {
            id: "proyectos",
            texto: "Mis proyectos",
            icono: FolderKanban
        },

        {
            id: "tareas",
            texto: "Mis tareas",
            icono: CheckSquare
        },

        {
            id: "archivos",
            texto: "Archivos",
            icono: FolderOpen
        },

        {
            id: "mensajes",
            texto: "Mensajes",
            icono: MessageSquare
        },

        {
            id: "solicitudes",
            texto: "Solicitudes",
            icono: FilePlus
        },

        {
            id: "perfil",
            texto: "Mi perfil",
            icono: User
        }

    ];

    return (

        <aside className="w-72 bg-slate-900 text-white h-screen flex flex-col shadow-xl">

            {/* LOGO */}

            <div className="p-6 border-b border-slate-700">

                <h1 className="text-2xl font-bold text-cyan-400">

                    CRM Freelancer

                </h1>

            </div>

            {/* PERFIL */}

            <div className="p-6 flex flex-col items-center">

                <img

                    src="https://i.pravatar.cc/120"

                    alt="Perfil"

                    className="w-24 h-24 rounded-full border-4 border-cyan-500"

                />

                <h2 className="mt-4 font-bold text-lg">

                    {usuario?.nombre}

                </h2>

                <p className="text-gray-400 text-sm">

                    Cliente

                </p>

            </div>

            {/* MENÚ */}

            <nav className="flex-1 px-4 space-y-2">

                {

                    menu.map(item => {

                        const Icono = item.icono;

                        return (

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

                                    rounded-xl

                                    transition

                                    ${vista===item.id

                                        ? "bg-cyan-600"

                                        : "hover:bg-slate-800"}

                                `}

                            >

                                <Icono size={20} />

                                {item.texto}

                            </button>

                        );

                    })

                }

            </nav>

            {/* FOOTER */}

            <div className="p-4 border-t border-slate-700">

                <button

                    onClick={cerrarSesion}

                    className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 rounded-xl py-3"

                >

                    <LogOut size={18}/>

                    Cerrar sesión

                </button>

            </div>

        </aside>

    );

}

export default SidebarCliente;