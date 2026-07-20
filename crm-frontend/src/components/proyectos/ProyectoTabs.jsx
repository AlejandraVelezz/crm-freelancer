function ProyectoTabs({ pestañaActiva, cambiarPestaña }) {

    const pestañas = [
        "Información",
        "Tareas",
        "Cronograma",
        "Archivos",
        "Comentarios",
        "Historial",
        "IA",
        "Facturación"
    ];

    return (

        <div className="bg-white rounded-xl shadow-lg p-3">

            <div className="flex flex-wrap gap-3">

                {

                    pestañas.map((pestaña) => (

                        <button

                            key={pestaña}

                            onClick={() => cambiarPestaña(pestaña)}

                            className={`
                                px-5
                                py-3
                                rounded-lg
                                font-medium
                                transition

                                ${
                                    pestañaActiva === pestaña

                                    ? "bg-blue-600 text-white"

                                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                                }
                            `}
                        >

                            {pestaña}

                        </button>

                    ))

                }

            </div>

        </div>

    );

}

export default ProyectoTabs;