function ConfirmDialog({

    abierto,

    titulo,

    mensaje,

    onCancelar,

    onConfirmar

}) {

    if (!abierto) return null;

    return (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white rounded-xl shadow-xl w-full max-w-md">

                <div className="p-6">

                    <h2 className="text-2xl font-bold text-slate-800">

                        {titulo}

                    </h2>

                    <p className="mt-3 text-slate-600">

                        {mensaje}

                    </p>

                    <div className="flex justify-end gap-3 mt-8">

                        <button

                            onClick={onCancelar}

                            className="px-5 py-2 rounded-lg border border-slate-300 hover:bg-slate-100"

                        >

                            Cancelar

                        </button>

                        <button

                            onClick={onConfirmar}

                            className="px-5 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"

                        >

                            Eliminar

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default ConfirmDialog;