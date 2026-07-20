function ProyectoHeader({ proyecto, volver }) {

    return (

        <div className="bg-white rounded-xl shadow-lg p-8">

            <button
                onClick={volver}
                className="bg-slate-700 text-white px-4 py-2 rounded-lg hover:bg-slate-800"
            >
                ← Volver
            </button>

            <h1 className="text-4xl font-bold text-slate-800 mt-6">
                {proyecto.nombre}
            </h1>

            <p className="text-slate-500 mt-2">
                {proyecto.descripcion}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

                <div>
                    <p className="text-sm text-slate-500">Cliente</p>
                    <p className="font-semibold">
                        {proyecto.cliente?.nombre}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">Freelancer</p>
                    <p className="font-semibold">
                        {proyecto.freelancer?.nombre}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">Estado</p>
                    <p className="font-semibold">
                        {proyecto.estado}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">Prioridad</p>
                    <p className="font-semibold">
                        {proyecto.prioridad}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">Fecha inicio</p>
                    <p className="font-semibold">
                        {proyecto.fecha_inicio}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">Fecha entrega</p>
                    <p className="font-semibold">
                        {proyecto.fecha_entrega}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">Presupuesto</p>
                    <p className="font-semibold">
                        ${proyecto.presupuesto}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">Progreso</p>
                    <p className="font-semibold">
                        {proyecto.progreso}%
                    </p>
                </div>

            </div>

            <div className="mt-8">

                <div className="w-full h-4 rounded-full bg-slate-200">

                    <div
                        className="h-4 rounded-full bg-blue-600 transition-all duration-500"
                        style={{
                            width: `${proyecto.progreso}%`
                        }}
                    />

                </div>

                <p className="mt-2 text-sm text-slate-500">
                    {proyecto.progreso}% completado
                </p>

            </div>

        </div>

    );

}

export default ProyectoHeader;