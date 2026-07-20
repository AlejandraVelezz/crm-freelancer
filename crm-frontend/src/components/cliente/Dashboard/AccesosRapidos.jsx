import Card from "../../ui/Card";

import {
    FolderKanban,
    CheckSquare,
    MessageCircle,
    FolderOpen
} from "lucide-react";

function AccesosRapidos() {

    const accesos = [

        {
            titulo: "Mis proyectos",
            descripcion: "Consulta el estado de tus proyectos.",
            icono: FolderKanban,
            color: "bg-blue-100 text-blue-600"
        },

        {
            titulo: "Mis tareas",
            descripcion: "Revisa las tareas asignadas.",
            icono: CheckSquare,
            color: "bg-green-100 text-green-600"
        },

        {
            titulo: "Mensajes",
            descripcion: "Comunícate con tu freelancer.",
            icono: MessageCircle,
            color: "bg-purple-100 text-purple-600"
        },

        {
            titulo: "Archivos",
            descripcion: "Descarga documentos compartidos.",
            icono: FolderOpen,
            color: "bg-orange-100 text-orange-600"
        }

    ];

    return (

        <Card>

            <h2 className="text-xl font-bold text-slate-800 mb-6">

                Accesos rápidos

            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                {

                    accesos.map(item=>{

                        const Icono = item.icono;

                        return(

                            <button

                                key={item.titulo}

                                className="border rounded-2xl p-5 hover:shadow-lg transition text-left"

                            >

                                <div
                                    className={`w-14 h-14 rounded-xl flex items-center justify-center ${item.color}`}
                                >

                                    <Icono size={28}/>

                                </div>

                                <h3 className="font-bold mt-4">

                                    {item.titulo}

                                </h3>

                                <p className="text-sm text-gray-500 mt-2">

                                    {item.descripcion}

                                </p>

                            </button>

                        );

                    })

                }

            </div>

        </Card>

    );

}

export default AccesosRapidos;