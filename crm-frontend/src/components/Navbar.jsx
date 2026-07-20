function Navbar({ usuario, cerrarSesion }) {
    return (

        <header className="flex justify-between items-center border-b border-gray-700 pb-4">

            <div>

                <h1 className="text-3xl font-bold text-blue-400">
                    CRM Freelancers
                </h1>

                <p className="text-gray-300 mt-2">

                    Bienvenido

                    <span className="text-green-400 font-bold">

                        {" "}{usuario?.nombre}

                    </span>

                </p>

                <p className="text-sm text-gray-400">

                    {usuario?.tipo_usuario}

                </p>

            </div>

            <button

                onClick={cerrarSesion}

                className="bg-red-600 px-4 py-2 rounded"

            >

                Cerrar sesión

            </button>

        </header>

    );
}

export default Navbar;