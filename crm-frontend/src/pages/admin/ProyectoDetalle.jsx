import { useState } from "react";

import ProyectoHeader from "../../components/proyectos/ProyectoHeader";
import ProyectoTabs from "../../components/proyectos/ProyectoTabs";

import ProyectoInfo from "../../components/proyectos/ProyectoInfo";
import ProyectoPlanTrabajo from "../../components/proyectos/ProyectoPlanTrabajo";
import ProyectoIA from "../../components/proyectos/ProyectoIA";
import ProyectoComentarios from "../../components/proyectos/ProyectoComentarios";
import ProyectoArchivos from "../../components/proyectos/ProyectoArchivos";
import ProyectoCronograma from "../../components/proyectos/ProyectoCronograma";
import ProyectoHistorial from "../../components/proyectos/ProyectoHistorial";
import ProyectoFacturacion from "../../components/proyectos/ProyectoFacturacion";

function ProyectoDetalle() {

    const [tab, setTab] = useState("informacion");

    return (

        <div className="space-y-6">

            <ProyectoHeader />

            <ProyectoTabs
                tab={tab}
                setTab={setTab}
            />

            {

                tab === "informacion" &&

                <ProyectoInfo />

            }

            {

                tab === "plan" &&

                <ProyectoPlanTrabajo />

            }

            {

                tab === "ia" &&

                <ProyectoIA />

            }

            {

                tab === "comentarios" &&

                <ProyectoComentarios />

            }

            {

                tab === "archivos" &&

                <ProyectoArchivos />

            }

            {

                tab === "cronograma" &&

                <ProyectoCronograma />

            }

            {

                tab === "historial" &&

                <ProyectoHistorial />

            }

            {

                tab === "facturacion" &&

                <ProyectoFacturacion />

            }

        </div>

    );

}

export default ProyectoDetalle;