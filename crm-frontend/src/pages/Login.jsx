import { useState } from "react";
import axios from "axios";

function Login({ onLogin, mostrarRegistro }) {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    async function iniciarSesion(e) {

    e.preventDefault();

    console.log("1. Entró a iniciarSesion");

    try {

        console.log("2. Antes del axios");

        const res = await axios.post(
    "http://127.0.0.1:8000/auth/login",
    {
        email,
        password
    }
);

alert(JSON.stringify(res.data));

        console.log("3. Respuesta recibida");
        console.log(res.data);

        localStorage.setItem(
            "token",
            res.data.access_token
        );

        console.log("4. Token guardado");

        localStorage.setItem(
            "usuario",
            JSON.stringify(res.data.usuario)
        );

        console.log("5. Usuario guardado");
        console.log(res.data.usuario);

        onLogin(res.data.usuario);

        console.log("6. onLogin ejecutado");

    }
    catch (error) {

    console.error("ERROR COMPLETO:", error);

    if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Datos:", error.response.data);
    }

    alert("Ocurrió un error.");
}

}

    return (

        <div className="max-w-md mx-auto mt-24 bg-white rounded-xl shadow-lg p-8">

            <h1 className="text-3xl font-bold mb-8">

                Iniciar Sesión

            </h1>

            <form
                onSubmit={iniciarSesion}
                className="space-y-5"
            >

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

                    className="w-full bg-blue-600 text-white rounded-lg py-3"

                >

                    Entrar

                </button>

            </form>

            <button

                onClick={mostrarRegistro}

                className="mt-6 text-blue-600"

            >

                Crear cuenta

            </button>

        </div>

    );

}

export default Login;