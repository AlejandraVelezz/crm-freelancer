import Badge from "../../components/ui/Badge";
import ProgressBar from "../../components/ui/ProgressBar";

import WorkflowPanel from "../../components/workflow/WorkflowPanel";

function ProyectoFreelancer({ proyecto }) {

    if (!proyecto) {

        return (

            <div className="p-8 text-center text-slate-500">

                Selecciona un proyecto.

            </div>

        );

    }

   return (

    <div>

        <h1>Proyecto cargado</h1>

    </div>

);

}

export default ProyectoFreelancer;