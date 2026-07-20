function Clientes({
    nuevoCliente,
    setNuevoCliente,
    crearCliente,
    clientes,
    clienteSeleccionado,
    seleccionarCliente
}) {

    return (

        <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700 space-y-4">

            <form
                onSubmit={crearCliente}
                className="space-y-2 mb-6"
            >

                <h3 className="text-lg font-bold text-blue-400">
                    Nuevo Cliente
                </h3>

                <input
                    type="text"
                    placeholder="Nombre"
                    className="w-full p-2 rounded bg-gray-700"
                    value={nuevoCliente.nombre}
                    onChange={(e)=>setNuevoCliente({...nuevoCliente,nombre:e.target.value})}
                    required
                />

                <input
                    type="text"
                    placeholder="Empresa"
                    className="w-full p-2 rounded bg-gray-700"
                    value={nuevoCliente.empresa}
                    onChange={(e)=>setNuevoCliente({...nuevoCliente,empresa:e.target.value})}
                />

                <input
                    type="email"
                    placeholder="Correo"
                    className="w-full p-2 rounded bg-gray-700"
                    value={nuevoCliente.email}
                    onChange={(e)=>setNuevoCliente({...nuevoCliente,email:e.target.value})}
                    required
                />

                <input
                    type="text"
                    placeholder="Teléfono"
                    className="w-full p-2 rounded bg-gray-700"
                    value={nuevoCliente.telefono}
                    onChange={(e)=>setNuevoCliente({...nuevoCliente,telefono:e.target.value})}
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    className="w-full p-2 rounded bg-gray-700"
                    value={nuevoCliente.password}
                    onChange={(e)=>setNuevoCliente({...nuevoCliente,password:e.target.value})}
                    required
                />

                <button
                    className="w-full bg-green-600 hover:bg-green-700 p-2 rounded font-bold"
                >
                    Crear Cliente
                </button>

            </form>

            <h3 className="text-xl font-bold text-gray-300">

                Clientes Disponibles

            </h3>

            <div className="space-y-2">

                {clientes.map((c)=>(

                    <div

                        key={c.id}

                        onClick={()=>seleccionarCliente(c)}

                        className={`p-3 rounded border cursor-pointer transition-all ${
                            clienteSeleccionado?.id===c.id
                            ? "bg-blue-900/40 border-blue-500"
                            : "bg-gray-700/50 border-gray-600 hover:bg-gray-700"
                        }`}

                    >

                        <p className="font-bold">{c.nombre}</p>

                        <p className="text-xs text-gray-400">

                            {c.email}

                        </p>

                    </div>

                ))}

            </div>

        </div>

    );

}

export default Clientes;