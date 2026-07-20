import React, { useState, useEffect } from 'react';
import ProyectosCliente from './ProyectosCliente';
import axios from 'axios';
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Clientes from "./components/Clientes";
import IA from "./components/IA";
import Usuarios from "./components/usuarios/Usuarios";
import Proyectos from "./components/proyectos/Proyectos";
import MainLayout from "./layout/MainLayout";
import MainContent from "./layout/MainContent";
import ClienteLayout from "./layout/ClienteLayout";
import AdminLayout from "./layout/AdminLayout";
import "./index.css";
import FreelancerLayout from "./layout/FreelancerLayout";



function App() {
  const API_CLIENTES = "http://127.0.0.1:8000/clientes/";
  const API_IA = "http://127.0.0.1:8000/ia/generar-correo";
  const API_PROYECTOS = "http://127.0.0.1:8000/proyectos/";
  const API_CORREO = "http://127.0.0.1:8000/correo/enviar";

  // --- ESTADOS DE AUTENTICACIÓN ---
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));
  const [usuario, setUsuario] = useState(
    

    JSON.parse(
        localStorage.getItem("usuario") || "null"
    )

);
  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authNombre, setAuthNombre] = useState('');

  // --- ESTADOS DE CLIENTES Y PANEL ---
  const [clientes, setClientes] = useState([]);
  const [nuevoCliente, setNuevoCliente] = useState({
    nombre: "",
    empresa: "",
    email: "",
    telefono: "",
    password: "",
    crear_portal: false

  });
  const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
  const [proyectosCliente, setProyectosCliente] = useState([]);
  const [nombreProyecto, setNombreProyecto] = useState('');
  const [descProyecto, setDescProyecto] = useState('');

  // --- ESTADOS DE LA IA (Para el mensaje) ---
  const [detalleProyecto, setDetalleProyecto] = useState('');
  const [tono, setTono] = useState('profesional');
  const [correoGenerated, setCorreoGenerated] = useState(null);
  const [cargandoIA, setCargandoIA] = useState(false);
 

  const [vista, setVista] = useState("clientes");

  // Cargar clientes automáticamente si ya está logueado
  const obtenerClientes = async () => {
    try {
      const tokenDinamico = localStorage.getItem("token");
      const res = await axios.get(API_CLIENTES, {
        headers: { Authorization: `Bearer ${tokenDinamico}` }
      });
      setClientes(res.data);
    } catch (error) {
      console.error("Error al obtener clientes:", error);
    }
  };

  const crearCliente = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        API_CLIENTES,
        nuevoCliente,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Cliente creado correctamente.");

      setNuevoCliente({
        nombre: "",
        empresa: "",
        email: "",
        telefono: "",
        password: "",
        crear_portal: false

      });

      obtenerClientes();

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.detail ||
        "Error al crear cliente."
      );

    }

  }

  useEffect(() => {
    if (isLoggedIn) {
      obtenerClientes();
    }
  }, [isLoggedIn]);

  const manejarLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/auth/login", {
        email: authEmail,
        password: authPassword // Viaja el texto plano que escribes
      });

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem(
        "usuario",
        JSON.stringify(res.data.usuario)
      );
      setUsuario(res.data.usuario);
      setIsLoggedIn(true);
      alert("¡Bienvenido de nuevo!");

      // Limpieza absoluta de inputs
      setAuthEmail('');
      setAuthPassword('');
    } catch (error) {
      console.error(error);
      alert("Credenciales incorrectas o error en el servidor");
    }
  };

  const manejarRegistro = async (e) => {
    e.preventDefault();
    try {
      // Mandamos el objeto con los datos reales de tus estados
      await axios.post("http://127.0.0.1:8000/auth/registro", {
        nombre: authNombre,
        email: authEmail,
        password: authPassword,
        tipo_usuario: "Freelancer"
      });

      alert("¡Registro exitoso! Ya puedes iniciar sesión.");
      setMostrarRegistro(false);

      // Limpieza absoluta para que no se herede la clave en el login
      setAuthNombre('');
      setAuthEmail('');
      setAuthPassword('');
    } catch (error) {
      console.error(error);
      alert("Error en el registro. Verifica los campos.");
    }
  };

  const cerrarSesion = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    setUsuario(null);
    setIsLoggedIn(false);
    setClientes([]);
    setClienteSeleccionado(null);
  };

  // --- SELECCIONAR CLIENTE Y CARGAR SUS PROYECTOS ---
  const seleccionarCliente = async (cliente) => {
    setClienteSeleccionado(cliente);
    // Limpiar el correo anterior
    setCorreoGenerated("");

    // Limpiar el formulario
    setDetalleProyecto("");
    setTono("profesional");
    try {
      const tokenDinamico = localStorage.getItem("token");
      const res = await axios.get(`${API_PROYECTOS}cliente/${cliente.id}`, {
        headers: { Authorization: `Bearer ${tokenDinamico}` }
      });
      setProyectosCliente(res.data);
    } catch (error) {
      console.error("Error al cargar proyectos:", error);
    }
  };

  // --- ACCIÓN: ENVIAR MENSAJE / GENERAR CORREO IA ---
  const generarCorreoIA = async (e) => {

    e.preventDefault();

    if (!clienteSeleccionado) {
      alert("Seleccione un cliente.");
      return;
    }

    try {

      setCargandoIA(true);

      const token = localStorage.getItem("token");

      const res = await axios.post(

        API_IA,

        {
          cliente_id: clienteSeleccionado.id,
          detalles: detalleProyecto,
          tono: tono
        },

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      );

      setCorreoGenerated(res.data);

      setDetalleProyecto("");
      setTono("profesional");

    }

    catch (error) {

      console.log(error.response);

      alert(
        error.response?.data?.detail ||
        "No se pudo generar el correo."
      );

    }

    finally {

      setCargandoIA(false);

    }

  }

  const enviarCorreo = async () => {

    if (!correoGenerated) {
      alert("Primero genera un correo.");
      return;
    }

    try {

      const token = localStorage.getItem("token");

      await axios.post(
        API_CORREO,
        {
          cliente_id: clienteSeleccionado.id,
          asunto: correoGenerated.asunto,
          contenido: correoGenerated.correo
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Correo enviado correctamente.");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.detail ||
        "No fue posible enviar el correo."
      );
    }

  }


  return (
    <div className="min-h-screen bg-slate-100" >
      {!isLoggedIn ? (
        /* ================= VISTA 1: ANTES DE ENTRAR (LOGIN / REGISTRO) ================= */
        <div className="max-w-md mx-auto mt-20 bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700">
          {mostrarRegistro ? (
            <form onSubmit={manejarRegistro} className="space-y-4">
              <h2 className="text-2xl font-bold text-center text-blue-400">Crear Cuenta</h2>
              <input
                type="text" placeholder="Nombre completo" required className="w-full p-2.5 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none"
                value={authNombre} onChange={(e) => setAuthNombre(e.target.value)}
                autoComplete="off"
              />
              <input
                type="email" placeholder="Correo electrónico" required className="w-full p-2.5 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none"
                value={authEmail} onChange={(e) => setAuthEmail(e.target.value)}
                autoComplete="off"
              />
              <input
                type="password"
                placeholder="Contraseña"
                required
                className="w-full p-2.5 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                autoComplete="new-password"
              />
              <button type="submit" className="w-full bg-green-600 hover:bg-green-700 p-2.5 rounded font-bold">Registrarse</button>
              <p className="text-sm text-center text-gray-400 mt-2">
                ¿Ya tienes cuenta? <button type="button" onClick={() => setMostrarRegistro(false)} className="text-blue-400 underline bg-none border-none p-0 cursor-pointer">Inicia Sesión</button>
              </p>
            </form>
          ) : (
            <form onSubmit={manejarLogin} className="space-y-4">
              <h2 className="text-2xl font-bold text-center text-blue-400">Iniciar Sesión</h2>
              <input
                type="email" placeholder="Correo electrónico" required className="w-full p-2.5 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none"
                value={authEmail} onChange={(e) => setAuthEmail(e.target.value)}
              />
              <input
                type="password" placeholder="Contraseña" required className="w-full p-2.5 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none"
                value={authPassword} onChange={(e) => setAuthPassword(e.target.value)}
              />
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 p-2.5 rounded font-bold">Ingresar</button>
              <p className="text-sm text-center text-gray-400 mt-2">
                ¿No tienes cuenta? <button type="button" onClick={() => setMostrarRegistro(true)} className="text-green-400 underline bg-none border-none p-0 cursor-pointer">Regístrate aquí</button>
              </p>
            </form>
          )}
        </div>
     ) : (

    


    usuario?.tipo_usuario === "Cliente" ? (

        <ClienteLayout
            usuario={usuario}
            cerrarSesion={cerrarSesion}
        />

    ) : usuario?.tipo_usuario === "Administrador" ? (

        <AdminLayout
            usuario={usuario}
            cerrarSesion={cerrarSesion}
        />

    ) : usuario?.tipo_usuario === "Freelancer" ? (

        <FreelancerLayout
            usuario={usuario}
            cerrarSesion={cerrarSesion}
        />

    ) : (

        <MainLayout
            usuario={usuario}
            cerrarSesion={cerrarSesion}
            vista={vista}
            setVista={setVista}
        >

            <MainContent
                vista={vista}
                nuevoCliente={nuevoCliente}
                setNuevoCliente={setNuevoCliente}
                crearCliente={crearCliente}
                clientes={clientes}
                clienteSeleccionado={clienteSeleccionado}
                seleccionarCliente={seleccionarCliente}
                detalleProyecto={detalleProyecto}
                setDetalleProyecto={setDetalleProyecto}
                tono={tono}
                setTono={setTono}
                cargandoIA={cargandoIA}
                generarCorreoIA={generarCorreoIA}
            />

        </MainLayout>

    




    )

  )}

  </div>
  );
}


export default App;