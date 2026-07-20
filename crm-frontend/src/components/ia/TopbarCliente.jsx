import {
    Bell,
    Search,
    CalendarDays
} from "lucide-react";

function TopbarCliente({ usuario }) {

    return (

        <header className="bg-white shadow-sm h-20 px-8 flex items-center justify-between">

            {/* IZQUIERDA */}

            <div>

                <h1 className="text-2xl font-bold text-slate-800">

                    Portal del Cliente

                </h1>

                <p className="text-gray-500 text-sm">

                    Bienvenido nuevamente, {usuario?.nombre}

                </p>

            </div>

            {/* CENTRO */}

            <div className="w-96 relative">

                <Search
                    className="absolute left-3 top-3 text-gray-400"
                    size={18}
                />

                <input

                    placeholder="Buscar proyectos..."

                    className="w-full border rounded-xl py-2 pl-10 pr-4 outline-none focus:ring-2 focus:ring-cyan-500"

                />

            </div>

            {/* DERECHA */}

            <div className="flex items-center gap-6">

                <button className="relative">

                    <Bell />

                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">

                        3

                    </span>

                </button>

                <div className="flex items-center gap-2">

                    <CalendarDays />

                    <span>

                        {new Date().toLocaleDateString()}

                    </span>

                </div>

            </div>

        </header>

    );

}

export default TopbarCliente;