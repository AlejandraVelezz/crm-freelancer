import { useEffect, useState } from "react";
import axios from "axios";
import UsuarioForm from "./UsuarioForm";
import UsuarioLista from "./UsuarioLista";

const API = "http://127.0.0.1:8000/usuarios/";

export default function Usuarios() {

    const token = localStorage.getItem("token");

    const [usuarios, setUsuarios] = useState([]);
    const [editando, setEditando] = useState(false);

    const [idEditar, setIdEditar] = useState(null);


    const [nuevo, setNuevo] = useState({
        nombre: "",
        email: "",
        password: "",
        tipo_usuario: "Freelancer"
    });

    useEffect(() => {
        cargarUsuarios();
    }, []);

    async function cargarUsuarios() {

        try {

            const res = await axios.get(API, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setUsuarios(res.data);

        } catch (err) {

            console.log(err);

        }

    }

    async function guardarUsuario(e) {

        e.preventDefault();

        try {

            if (editando) {

                await axios.put(

                    API + idEditar,

                    nuevo,

                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }

                );

                alert("Usuario actualizado.");

            }

            else {

                await axios.post(

                    API,

                    nuevo,

                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }

                );

                alert("Usuario creado.");

            }

            setNuevo({
                nombre: "",
                email: "",
                password: "",
                tipo_usuario: "Freelancer"
            });

            setEditando(false);

            setIdEditar(null);

            cargarUsuarios();

        }

        catch (err) {

            alert(
                err.response?.data?.detail ||
                "Error"
            );

        }

    }

    return (

        <div className="space-y-6">

            <UsuarioForm

                nuevo={nuevo}
                setNuevo={setNuevo}

                guardarUsuario={guardarUsuario}

                editando={editando}

            />

            <UsuarioLista

                usuarios={usuarios}

                setNuevo={setNuevo}

                setEditando={setEditando}

                setIdEditar={setIdEditar}

            />

        </div>

    );

}