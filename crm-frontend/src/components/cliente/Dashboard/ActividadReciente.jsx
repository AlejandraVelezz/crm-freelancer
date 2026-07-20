import Card from "../../ui/Card";

import {
    CheckCircle2,
    FolderKanban,
    FileText,
    MessageSquare
} from "lucide-react";

function ActividadReciente({ actividad }) {

    const obtenerIcono = (titulo) => {

        if (titulo.toLowerCase().includes("tarea"))
            return <CheckCircle2 className="text-green-600" size={20} />;

        if (titulo.toLowerCase().includes("proyecto"))
            return <FolderKanban className="text-blue-600" size={20} />;

        if (titulo.toLowerCase().includes("archivo"))
            return <FileText className="text-orange-500" size={20} />;

        return <MessageSquare className="text-cyan-600" size={20} />;

    };

    return (

        <Card>

            <h2 className="text-xl font-bold text-slate-800 mb-6">

                Actividad reciente

            </h2>

            <div className="space-y-5">

                {actividad.map((item) => (

                    <div
                        key={item.id}
                        className="flex items-start gap-4"
                    >

                        <div className="mt-1">

                            {obtenerIcono(item.titulo)}

                        </div>

                        <div className="flex-1">

                            <p className="font-medium text-slate-700">

                                {item.titulo}

                            </p>

                            <p className="text-sm text-gray-500">

                                {item.fecha}

                            </p>

                        </div>

                    </div>

                ))}

            </div>

        </Card>

    );

}

export default ActividadReciente;