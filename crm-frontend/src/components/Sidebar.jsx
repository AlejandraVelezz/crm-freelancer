function Sidebar({ vista, setVista }) {

    const usuario = JSON.parse(
        localStorage.getItem("usuario")
    );

    const rol = usuario?.rol;

    return (

        <div className="flex gap-3 mb-6">

            {/* CLIENTES */}
            {(rol === "Administrador" || rol === "Cliente") && (

                <button

                    onClick={() => setVista("clientes")}

                    className={`px-4 py-2 rounded ${
                        vista === "clientes"
                            ? "bg-blue-600"
                            : "bg-gray-700"
                    }`}

                >

                    Clientes

                </button>

            )}

            {/* USUARIOS */}
            {rol === "Administrador" && (

                <button

                    onClick={() => setVista("usuarios")}

                    className={`px-4 py-2 rounded ${
                        vista === "usuarios"
                            ? "bg-blue-600"
                            : "bg-gray-700"
                    }`}

                >

                    Usuarios

                </button>

            )}

            {/* PROYECTOS */}
            {(rol === "Administrador" ||
                rol === "Cliente" ||
                rol === "Freelancer") && (

                <button

                    onClick={() => setVista("proyectos")}

                    className={`px-4 py-2 rounded ${
                        vista === "proyectos"
                            ? "bg-blue-600"
                            : "bg-gray-700"
                    }`}

                >

                    Proyectos

                </button>

            )}

            {/* IA */}
            {(rol === "Administrador" ||
                rol === "Freelancer") && (

                <button

                    onClick={() => setVista("ia")}

                    className={`px-4 py-2 rounded ${
                        vista === "ia"
                            ? "bg-blue-600"
                            : "bg-gray-700"
                    }`}

                >

                    IA

                </button>

            )}

        </div>

    );

}

export default Sidebar;