import { useState } from "react";
import axios from "axios";

function Registro({ volverLogin }) {

    const [nombre, setNombre] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    async function registrar(e) {

        e.preventDefault();

        try {

            await axios.post(
                "http://127.0.0.1:8000/auth/registro",
                {
                    nombre,
                    email,
                    password,
                    tipo_usuario: "Freelancer"
                }
            );

            alert("Registro exitoso.");

            volverLogin();

        }

        catch (error) {

            alert(
                error.response?.data?.detail ||
                "Error al registrar."
            );

        }

    }

    return (

        <div className="max-w-md mx-auto mt-24 bg-white rounded-xl shadow-lg p-8">

            <h1 className="text-3xl font-bold mb-8">

                Crear Cuenta

            </h1>

            <form
                onSubmit={registrar}
                className="space-y-5"
            >

                <input

                    type="text"

                    placeholder="Nombre"

                    value={nombre}

                    onChange={(e)=>setNombre(e.target.value)}

                    className="w-full border rounded-lg p-3"

                    required

                />

                <input

                    type="email"

                    placeholder="Correo"

                    value={email}

                    onChange={(e)=>setEmail(e.target.value)}

                    className="w-full border rounded-lg p-3"

                    required

                />

                <input

                    type="password"

                    placeholder="Contraseña"

                    value={password}

                    onChange={(e)=>setPassword(e.target.value)}

                    className="w-full border rounded-lg p-3"

                    required

                />

                <button

                    className="w-full bg-green-600 text-white rounded-lg py-3"

                >

                    Registrarse

                </button>

            </form>

            <button

                onClick={volverLogin}

                className="mt-6 text-blue-600"

            >

                Ya tengo una cuenta

            </button>

        </div>

    );

}

export default Registro;