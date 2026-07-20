import useProyectosFreelancer from "../../hooks/useProyectosFreelancer";
import StatCard from "../../components/ui/StatCard";
import Tabla from "../../components/ui/Tabla";
import Badge from "../../components/ui/Badge";

import ProgressBar from "../../components/ui/ProgressBar";

function DashboardFreelancer({ abrirProyecto }) {

    const {
        proyectos,
        cargando,
        estadisticas
    } = useProyectosFreelancer();

    if (cargando) {
        return <h2>Cargando proyectos...</h2>;
    }

    return (
        <div className="space-y-8">

            <h1 className="text-3xl font-bold">
                Dashboard Freelancer
            </h1>

            <div className="grid grid-cols-4 gap-5">

                <StatCard
                    titulo="Proyectos"
                    valor={estadisticas.proyectos}
                    color="blue"
                />

                <StatCard
                    titulo="Pendientes"
                    valor={estadisticas.pendientes}
                    color="yellow"
                />

                <StatCard
                    titulo="En Desarrollo"
                    valor={estadisticas.desarrollo}
                    color="green"
                />

                <StatCard
                    titulo="Finalizados"
                    valor={estadisticas.finalizados}
                    color="emerald"
                />

            </div>


            <Tabla
    columnas={[
    "Proyecto",
    "Cliente",
    "Estado",
    "Progreso"
]}
>
    {proyectos.map((proyecto) => (
        <tr key={proyecto.id}>
           <td className="p-4">
    <button
    onClick={() => abrirProyecto(proyecto)}
    className="text-blue-600 hover:underline font-semibold"
>
    {proyecto.nombre}
</button>
</td>

            <td className="p-4">
                {proyecto.cliente?.nombre}
            </td>

            <td className="p-4">
                <Badge estado={proyecto.estado} />
            </td>
            <td className="p-4">
              <ProgressBar porcentaje={proyecto.progreso ?? 0} />
            </td>
        </tr>
    ))}
</Tabla>

        </div>
    );
}

export default DashboardFreelancer;