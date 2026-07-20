import Clientes from "../components/Clientes";
import IA from "../components/IA";
import Usuarios from "../components/usuarios/Usuarios";
import Proyectos from "../components/proyectos/Proyectos";

export default function MainContent({

    vista,

    // Clientes
    nuevoCliente,
    setNuevoCliente,
    crearCliente,
    clientes,
    clienteSeleccionado,
    seleccionarCliente,

    // IA
    detalleProyecto,
    setDetalleProyecto,
    tono,
    setTono,
    cargandoIA,
    generarCorreoIA

}) {

    if (vista === "clientes") {

        return (

            <Clientes
                nuevoCliente={nuevoCliente}
                setNuevoCliente={setNuevoCliente}
                crearCliente={crearCliente}
                clientes={clientes}
                clienteSeleccionado={clienteSeleccionado}
                seleccionarCliente={seleccionarCliente}
            />

        );

    }

    if (vista === "usuarios") {

        return <Usuarios />;

    }

    if (vista === "proyectos") {

        return <Proyectos />;

    }

    if (vista === "ia") {

        return <IA />;

    }

    return null;

}