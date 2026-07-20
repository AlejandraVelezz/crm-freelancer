import React from "react";

function Dashboard({ usuario, cerrarSesion }) {
  return (
    <div className="space-y-6">

      <header className="flex justify-between items-center border-b border-gray-700 pb-4">

        <div>
          <h1 className="text-3xl font-bold text-blue-400">
            Panel CRM Freelancers
          </h1>

          <p className="text-gray-300 mt-2">
            Bienvenido{" "}
            <span className="text-green-400 font-bold">
              {usuario?.nombre}
            </span>
          </p>

          <p className="text-sm text-gray-400">
            Rol:
            <span className="text-yellow-400 font-semibold">
              {" "}{usuario?.tipo_usuario}
            </span>
          </p>
        </div>

        <button
          onClick={cerrarSesion}
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-bold"
        >
          Cerrar sesión
        </button>

      </header>

      <h2 className="text-xl font-bold text-white">
        Dashboard
      </h2>

    </div>
  );
}

export default Dashboard;