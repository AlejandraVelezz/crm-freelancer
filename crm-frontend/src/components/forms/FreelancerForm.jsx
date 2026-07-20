import { useState, useEffect } from "react";
import Boton from "../ui/Boton";

function FreelancerForm({
  freelancer,

  onGuardar,

  onCancelar,
}) {
  const [formulario, setFormulario] = useState({
    nombre: "",
    email: "",
    telefono: "",
    especialidad: "",
    experiencia: 0,
    tarifa_hora: 0,
    estado: "Disponible",
    descripcion: "",
    portafolio: "",
    github: "",
    linkedin: "",
    password: "",
  });

  useEffect(() => {
    if (freelancer) {
      setFormulario({
        nombre: freelancer.nombre || "",
        email: freelancer.email || "",
        telefono: freelancer.telefono || "",
        especialidad: freelancer.especialidad || "",
        experiencia: freelancer.experiencia || 0,
        tarifa_hora: freelancer.tarifa_hora || 0,
        estado: freelancer.estado || "Disponible",
        descripcion: freelancer.descripcion || "",
        portafolio: freelancer.portafolio || "",
        github: freelancer.github || "",
        linkedin: freelancer.linkedin || "",
        password: "",
      });
    } else {
      setFormulario({
        nombre: "",
        email: "",
        telefono: "",
        especialidad: "",
        experiencia: 0,
        tarifa_hora: 0,
        estado: "Disponible",
        descripcion: "",
        portafolio: "",
        github: "",
        linkedin: "",
        password: "",
      });
    }
  }, [freelancer]);

  function cambiar(e) {
    setFormulario({
      ...formulario,

      [e.target.name]: e.target.value,
    });
  }

  function enviar(e) {
    e.preventDefault();

    onGuardar(formulario);
  }

  return (
    <form onSubmit={enviar} className="space-y-4 pb-6">
      <input
        name="nombre"
        value={formulario.nombre}
        onChange={cambiar}
        placeholder="Nombre completo"
        className="w-full border rounded-lg p-3"
        required
      />

      <input
        name="email"
        type="email"
        value={formulario.email}
        onChange={cambiar}
        placeholder="Correo"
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
        name="especialidad"
        value={formulario.especialidad}
        onChange={cambiar}
        placeholder="Especialidad"
        className="w-full border rounded-lg p-3"
        required
      />

      <input
        name="experiencia"
        type="number"
        value={formulario.experiencia}
        onChange={cambiar}
        placeholder="Años de experiencia"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="tarifa_hora"
        type="number"
        value={formulario.tarifa_hora}
        onChange={cambiar}
        placeholder="Tarifa por hora"
        className="w-full border rounded-lg p-3"
      />

      <select
        name="estado"
        value={formulario.estado}
        onChange={cambiar}
        className="w-full border rounded-lg p-3"
      >
        <option>Disponible</option>
        <option>Ocupado</option>
        <option>Inactivo</option>
      </select>

      <textarea
        name="descripcion"
        value={formulario.descripcion}
        onChange={cambiar}
        placeholder="Descripción profesional"
        rows="3"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="portafolio"
        value={formulario.portafolio}
        onChange={cambiar}
        placeholder="Portafolio"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="github"
        value={formulario.github}
        onChange={cambiar}
        placeholder="GitHub"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="linkedin"
        value={formulario.linkedin}
        onChange={cambiar}
        placeholder="LinkedIn"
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

      <div className="sticky bottom-0 bg-white pt-4 border-t flex justify-end gap-3">

    <Boton
        variant="secondary"
        type="button"
        onClick={onCancelar}
    >
        Cancelar
    </Boton>

    <Boton
        variant="primary"
        type="submit"
    >
        Guardar
    </Boton>

</div>
    </form>
  );
}

export default FreelancerForm;
