import { useState, useEffect } from "react";

import Boton from "../ui/Boton";

function ClienteForm({

    cliente,

    onGuardar,

    onCancelar

}) {

    const [formulario, setFormulario] = useState({

        nombre: "",

        empresa: "",

        email: "",

        telefono: "",

        password: ""

    });

    useEffect(() => {

    if (cliente) {

        setFormulario({

            nombre: cliente.nombre || "",

            empresa: cliente.empresa || "",

            email: cliente.email || "",

            telefono: cliente.telefono || "",

            password: ""

        });

    } else {

        setFormulario({

            nombre: "",

            empresa: "",

            email: "",

            telefono: "",

            password: ""

        });

    }

}, [cliente]);

    function cambiar(e) {

        setFormulario({

            ...formulario,

            [e.target.name]: e.target.value

        });

    }

    function enviar(e) {

    e.preventDefault();

    console.log("FORMULARIO ENVIADO");
    console.log(formulario);

    onGuardar(formulario);

}

    return (

        <form

            onSubmit={enviar}

            className="space-y-5"

        >

            <input

                name="nombre"

                value={formulario.nombre}

                onChange={cambiar}

                placeholder="Nombre"

                className="w-full border rounded-lg p-3"

                required

            />

            <input

                name="empresa"

                value={formulario.empresa}

                onChange={cambiar}

                placeholder="Empresa"

                className="w-full border rounded-lg p-3"

            />

            <input

                name="email"

                type="email"

                value={formulario.email}

                onChange={cambiar}

                placeholder="Correo electrónico"

                className="w-full border rounded-lg p-3"

                required

            />

            <input

                name="telefono"

                value={formulario.telefono}

                onChange={cambiar}

                placeholder="Teléfono"

                className="w-full border rounded-lg p-3"

            />

            <input

                name="password"

                type="password"

                value={formulario.password}

                onChange={cambiar}

                placeholder="Contraseña"

                className="w-full border rounded-lg p-3"

            />

            <div className="flex justify-end gap-3">

                <Boton

    color="gray"

    type="button"

    onClick={onCancelar}

>

    Cancelar

</Boton>

                <Boton

                    color="blue"

                    type="submit"

                >

                    Guardar

                </Boton>

            </div>

        </form>

    );

}

export default ClienteForm;