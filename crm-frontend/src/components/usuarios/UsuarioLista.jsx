export default function UsuarioLista({

    usuarios,

    setNuevo,

    setEditando,

    setIdEditar

}) {

    return (

        <div className="bg-gray-800 rounded-lg p-6">

            <h2 className="text-xl font-bold mb-5">
                Usuarios registrados
            </h2>

            {

                usuarios.map((u) => (

                    <div
                        key={u.id}
                        className="border border-gray-700 rounded p-4 mb-3"
                    >

                        <h3 className="font-bold">
                            {u.nombre}
                        </h3>

                        <p>{u.email}</p>

                        <p className="text-blue-400">
                            {u.tipo_usuario}
                        </p>

                        <div className="flex gap-3 mt-3">

                            <button

                                onClick={() => {

                                    setNuevo({

                                        nombre: u.nombre,
                                        email: u.email,
                                        password: "",
                                        tipo_usuario: u.tipo_usuario

                                    });

                                    setEditando(true);

                                    setIdEditar(u.id);

                                }}

                                className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded"

                            >

                                Editar

                            </button>

                        </div>

                    </div>

                ))

            }

        </div>

    );

}