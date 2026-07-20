import Card from "../../ui/Card";
import Progress from "../../ui/Progress";
import Badge from "../../ui/Badge";

import {
    CalendarDays,
    User,
    FolderKanban
} from "lucide-react";


function ProyectoActivo({proyecto}) {


    return (

        <Card>

            <div className="flex justify-between items-start">

                <div>

                    <div className="flex items-center gap-3">

                        <FolderKanban
                            className="text-blue-600"
                            size={28}
                        />

                        <h2 className="text-2xl font-bold text-slate-800">

                            Proyecto Activo

                        </h2>

                    </div>

                    <h3 className="mt-5 text-xl font-semibold">

                        {proyecto.nombre}

                    </h3>

                    <p className="text-slate-500 mt-2">

                        {proyecto.descripcion}

                    </p>

                </div>

                <Badge color="blue">

                    {proyecto.estado}

                </Badge>

            </div>

            <div className="mt-8">

                <div className="flex justify-between mb-2">

                    <span className="font-medium">

                        Avance del proyecto

                    </span>

                    <span className="font-bold text-blue-600">

                        {proyecto.progreso}%

                    </span>

                </div>

                <Progress porcentaje={proyecto.progreso} />

            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-8">

                <div className="flex items-center gap-3">

                    <CalendarDays
                        className="text-blue-500"
                    />

                    <div>

                        <p className="text-sm text-slate-500">

                            Fecha estimada de entrega

                        </p>

                        <h4 className="font-semibold">

                            {proyecto.entrega}

                        </h4>

                    </div>

                </div>

                <div className="flex items-center gap-3">

                    <User
                        className="text-green-500"
                    />

                    <div>

                        <p className="text-sm text-slate-500">

                            Freelancer asignado

                        </p>

                        <h4 className="font-semibold">

                            {proyecto.freelancer}

                        </h4>

                    </div>

                </div>

            </div>

        </Card>

    );

}

export default ProyectoActivo;