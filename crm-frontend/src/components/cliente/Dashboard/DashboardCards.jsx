import Card from "../../ui/Card";

function DashboardCards({ resumen }) {

    const datos = [

        {
            titulo: "Proyectos",
            valor: resumen.proyectos,
            color: "text-blue-600"
        },

        {
            titulo: "Tareas",
            valor: resumen.tareas,
            color: "text-green-600"
        },

        {
            titulo: "Archivos",
            valor: resumen.archivos,
            color: "text-purple-600"
        },

        {
            titulo: "Mensajes",
            valor: resumen.mensajes,
            color: "text-red-600"
        }

    ];

    return (

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            {datos.map((card) => (

                <Card key={card.titulo}>

                    <p className="text-gray-500">

                        {card.titulo}

                    </p>

                    <h2 className={`text-4xl font-bold mt-3 ${card.color}`}>

                        {card.valor}

                    </h2>

                </Card>

            ))}

        </div>

    );

}

export default DashboardCards;