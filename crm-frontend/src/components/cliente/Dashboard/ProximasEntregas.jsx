import Card from "../../ui/Card";
import Progress from "../../ui/Progress";
import Badge from "../../ui/Badge";

function ProximasEntregas({ entregas }) {

    return (

        <Card>

            <h2 className="text-xl font-bold text-slate-800 mb-6">

                Próximas entregas

            </h2>

            <div className="space-y-6">

                {entregas.map((item) => (

                    <div key={item.id}>

                        <div className="flex justify-between items-center">

                            <h3 className="font-semibold">

                                {item.proyecto}

                            </h3>

                            <Badge color="blue">

                                {item.estado}

                            </Badge>

                        </div>

                        <p className="text-sm text-gray-500 mt-1">

                            Fecha de entrega: {item.fecha}

                        </p>

                        <div className="mt-3">

                            <Progress porcentaje={item.progreso} />

                        </div>

                        <p className="text-right text-sm mt-2 text-blue-600 font-semibold">

                            {item.progreso}%

                        </p>

                    </div>

                ))}

            </div>

        </Card>

    );

}

export default ProximasEntregas;