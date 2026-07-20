import Boton from "../ui/Boton";

function AccionesProyecto({

    proyecto,

    iniciarProyecto,

    enviarRevision,

    finalizarProyecto

}) {

    return (

        <div className="flex gap-2">

            {

                proyecto.estado === "Pendiente" && (

                    <Boton

                        onClick={() => iniciarProyecto(proyecto.id)}

                    >

                        ▶ Iniciar

                    </Boton>

                )

            }

            {

                proyecto.estado === "En desarrollo" && (

                    <Boton

                        onClick={() => enviarRevision(proyecto.id)}

                    >

                        📤 Enviar revisión

                    </Boton>

                )

            }

            {

                proyecto.estado === "En revisión" && (

                    <Boton

                        onClick={() => finalizarProyecto(proyecto.id)}

                    >

                        ✅ Finalizar

                    </Boton>

                )

            }

            {

                proyecto.estado === "Finalizado" && (

                    <span

                        className="text-green-600 font-semibold"

                    >

                        ✔ Proyecto terminado

                    </span>

                )

            }

        </div>

    );

}

export default AccionesProyecto;