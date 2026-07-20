import Card from "../../ui/Card";
import Button from "../../ui/Boton";

import {
    Mail,
    Clock,
    Star
} from "lucide-react";

function FreelancerCard({ freelancer }) {

    return (

        <Card>

            <h2 className="text-xl font-bold text-slate-800 mb-6">

                Freelancer asignado

            </h2>

            <div className="flex flex-col items-center">

                <img

                    src={freelancer.foto}

                    alt={freelancer.nombre}

                    className="w-28 h-28 rounded-full border-4 border-blue-500"

                />

                <h3 className="mt-4 text-xl font-bold">

                    {freelancer.nombre}

                </h3>

                <p className="text-gray-500">

                    {freelancer.cargo}

                </p>

            </div>

            <div className="mt-6 space-y-4">

                <div className="flex items-center gap-3">

                    <Star
                        className="text-yellow-500"
                        size={20}
                    />

                    <span>

                        Calificación: {freelancer.calificacion}

                    </span>

                </div>

                <div className="flex items-center gap-3">

                    <Mail
                        className="text-blue-600"
                        size={20}
                    />

                    <span>

                        {freelancer.email}

                    </span>

                </div>

                <div className="flex items-center gap-3">

                    <Clock
                        className="text-green-600"
                        size={20}
                    />

                    <span>

                        {freelancer.ultimaConexion}

                    </span>

                </div>

            </div>

            <div className="mt-6">

                <Button className="w-full">

                    Enviar mensaje

                </Button>

            </div>

        </Card>

    );

}

export default FreelancerCard;