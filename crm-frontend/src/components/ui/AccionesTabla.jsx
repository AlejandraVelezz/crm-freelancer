function AccionesTabla({

    onEditar,

    onEliminar,

    onVer

}) {

    return (

        <div className="flex justify-center gap-2">

            {

                onVer && (

                    <button

                        onClick={onVer}

                        className="px-3 py-2 rounded-lg bg-sky-100 text-sky-700 hover:bg-sky-200 transition"

                    >

                        👁 Ver

                    </button>

                )

            }

            {

                onEditar && (

                    <button

                        onClick={onEditar}

                        className="px-3 py-2 rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200 transition"

                    >

                        ✏ Editar

                    </button>

                )

            }

            {

                onEliminar && (

                    <button

                        onClick={onEliminar}

                        className="px-3 py-2 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition"

                    >

                        🗑 Eliminar

                    </button>

                )

            }

        </div>

    );

}

export default AccionesTabla;