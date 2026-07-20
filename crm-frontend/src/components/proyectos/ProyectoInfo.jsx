function ProyectoInfo({ proyecto }) {

    return (

        <div className="bg-white rounded-xl shadow-lg p-8">

            <h2 className="text-2xl font-bold mb-6">

                Información General

            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                <div>
                    <p className="text-sm text-slate-500">
                        Nombre del proyecto
                    </p>

                    <p className="font-semibold">
                        {proyecto.nombre}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Cliente
                    </p>

                    <p className="font-semibold">
                        {proyecto.cliente}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Freelancer
                    </p>

                    <p className="font-semibold">
                        {proyecto.freelancer}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Estado
                    </p>

                    <p className="font-semibold">
                        {proyecto.estado}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Prioridad
                    </p>

                    <p className="font-semibold">
                        {proyecto.prioridad}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Fecha de inicio
                    </p>

                    <p className="font-semibold">
                        {proyecto.fechaInicio}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Fecha de entrega
                    </p>

                    <p className="font-semibold">
                        {proyecto.fechaEntrega}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Presupuesto
                    </p>

                    <p className="font-semibold">
                        ${proyecto.presupuesto}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-slate-500">
                        Progreso
                    </p>

                    <p className="font-semibold">
                        {proyecto.progreso}%
                    </p>
                </div>

            </div>

            <div className="mt-8">

                <h3 className="font-bold text-lg mb-2">

                    Descripción

                </h3>

                <p className="text-slate-600 leading-7">

                    {proyecto.descripcion}

                </p>

            </div>

        </div>

    );

}

export default ProyectoInfo;