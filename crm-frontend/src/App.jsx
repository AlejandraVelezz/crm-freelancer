
import { useState } from "react";

import Login from "./pages/Login";
import Registro from "./pages/Registro";

import AdminLayout from "./layout/AdminLayout";
import ClienteLayout from "./layout/ClienteLayout";
import FreelancerLayout from "./layout/FreelancerLayout";

function App() {

    const [usuario, setUsuario] = useState(

        JSON.parse(localStorage.getItem("usuario") || "null")

    );

    const [mostrarRegistro, setMostrarRegistro] = useState(false);

    function iniciarSesion(usuarioLogueado) {

        setUsuario(usuarioLogueado);

    }

    function cerrarSesion() {

        localStorage.removeItem("token");

        localStorage.removeItem("usuario");

        setUsuario(null);

    }

    if (!usuario) {

        return mostrarRegistro ? (

            <Registro

                volverLogin={() => setMostrarRegistro(false)}

            />

        ) : (

            <Login

                onLogin={iniciarSesion}

                mostrarRegistro={() => setMostrarRegistro(true)}

            />

        );

    }

    switch (usuario.tipo_usuario) {

        case "Administrador":

            return (

                <AdminLayout

                    usuario={usuario}

                    cerrarSesion={cerrarSesion}

                />

            );

        case "Cliente":

            return (

                <ClienteLayout

                    usuario={usuario}

                    cerrarSesion={cerrarSesion}

                />

            );

        case "Freelancer":

            return (

                <FreelancerLayout

                    usuario={usuario}

                    cerrarSesion={cerrarSesion}

                />

            );

        default:

            return <h1>Tipo de usuario no válido.</h1>;

    }

}

export default App;