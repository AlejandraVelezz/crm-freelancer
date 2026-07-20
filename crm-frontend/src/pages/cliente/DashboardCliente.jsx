import DashboardCards from "../../components/cliente/Dashboard/DashboardCards";
import ProyectoActivo from "../../components/cliente/Dashboard/ProyectoActivo";
import ActividadReciente from "../../components/cliente/Dashboard/ActividadReciente";
import FreelancerCard from "../../components/cliente/Dashboard/FreelancerCard";
import AccesosRapidos from "../../components/cliente/Dashboard/AccesosRapidos";
import ProximasEntregas from "../../components/cliente/Dashboard/ProximasEntregas";

import useDashboardCliente from "../../hooks/useDashboardCliente";

function DashboardCliente() {

    const dashboard = useDashboardCliente();

    return (

        <div className="space-y-6">

    <FreelancerCard
        freelancer={dashboard.freelancer}
    />

    <ProximasEntregas
        entregas={dashboard.proximasEntregas}
    />

    <AccesosRapidos />

</div>

    );

}

export default DashboardCliente;