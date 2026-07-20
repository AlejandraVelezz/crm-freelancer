export default function UsuarioForm({

    nuevo,
    setNuevo,
    guardarUsuario,
    editando

}) {

    return (

        <div className="bg-gray-800 rounded-lg p-6">

            <h2 className="text-2xl font-bold mb-5">
                Usuarios
            </h2>

            <form
                onSubmit={guardarUsuario}
                className="space-y-3"
            >

                <input
                    placeholder="Nombre"
                    className="w-full p-2 rounded bg-gray-700"
                    value={nuevo.nombre}
                    onChange={(e)=>
                        setNuevo({
                            ...nuevo,
                            nombre:e.target.value
                        })
                    }
                />

                <input
                    placeholder="Correo"
                    className="w-full p-2 rounded bg-gray-700"
                    value={nuevo.email}
                    onChange={(e)=>
                        setNuevo({
                            ...nuevo,
                            email:e.target.value
                        })
                    }
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    className="w-full p-2 rounded bg-gray-700"
                    value={nuevo.password}
                    onChange={(e)=>
                        setNuevo({
                            ...nuevo,
                            password:e.target.value
                        })
                    }
                />

                <select
                    className="w-full p-2 rounded bg-gray-700"
                    value={nuevo.tipo_usuario}
                    onChange={(e)=>
                        setNuevo({
                            ...nuevo,
                            tipo_usuario:e.target.value
                        })
                    }
                >

                    <option>Administrador</option>
                    <option>Freelancer</option>

                </select>

                <button
                    className="w-full bg-blue-600 rounded p-2 font-bold"
                >
                    {editando
                        ? "Actualizar Usuario"
                        : "Crear Usuario"}
                </button>

            </form>

        </div>

    );

}