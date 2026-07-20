import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000";

function Usuarios() {

    const [usuarios, setUsuarios] = useState([]);

    const [nuevo, setNuevo] = useState({
        nombre: "",
        email: "",
        password: "",
        tipo_usuario: "Freelancer"
    });

    const token = localStorage.getItem("token");

    const cargarUsuarios = async () => {
        try {

            const res = await axios.get(`${API}/usuarios`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setUsuarios(res.data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        cargarUsuarios();
    }, []);

    const crearUsuario = async () => {

        try {

            await axios.post(
                `${API}/usuarios`,
                nuevo,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setNuevo({
                nombre: "",
                email: "",
                password: "",
                tipo_usuario: "Freelancer"
            });

            cargarUsuarios();

        } catch (error) {
            alert(error.response?.data?.detail || "Error");
        }

    };

    return (

        <div className="space-y-5">

            <h2 className="text-2xl font-bold">
                Usuarios
            </h2>

            <div className="grid gap-3">

                <input
                    placeholder="Nombre"
                    value={nuevo.nombre}
                    onChange={(e)=>setNuevo({...nuevo,nombre:e.target.value})}
                />

                <input
                    placeholder="Correo"
                    value={nuevo.email}
                    onChange={(e)=>setNuevo({...nuevo,email:e.target.value})}
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    value={nuevo.password}
                    onChange={(e)=>setNuevo({...nuevo,password:e.target.value})}
                />

                <select
                    value={nuevo.tipo_usuario}
                    onChange={(e)=>setNuevo({...nuevo,tipo_usuario:e.target.value})}
                >
                    <option>Administrador</option>
                    <option>Freelancer</option>
                </select>

                <button onClick={crearUsuario}>
                    Crear usuario
                </button>

            </div>

            <hr/>

            {usuarios.map(usuario=>(

                <div
                    key={usuario.id}
                    className="border p-3 rounded"
                >

                    <b>{usuario.nombre}</b>

                    <br/>

                    {usuario.email}

                    <br/>

                    {usuario.tipo_usuario}

                </div>

            ))}

        </div>

    );

}

export default Usuarios;