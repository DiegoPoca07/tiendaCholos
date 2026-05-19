import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom"; 
import { ChevronDown } from "lucide-react";     // Ícono para botón de volver
import Swal from "sweetalert2";                 // Librería para alertas modernas
import axios from "axios";

// Componente principal para agregar un nuevo administrador
export default function AgregarAdministrador() {
  const navigate = useNavigate(); // Hook de navegación
  const location = useLocation();
  const { id } = useParams();
  const isEditing = Boolean(id);
  const adminToEdit = location.state?.admin;

  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    phone: "",
    email: "",
    password: ""
  });

  useEffect(() => {
    if (adminToEdit) {
      setFormData({
        name: adminToEdit.name || "",
        lastName: adminToEdit.lastName || "",
        phone: adminToEdit.phone || "",
        email: adminToEdit.email || adminToEdit.mail || "",
        password: ""
      });
    }
  }, [adminToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Función para volver a la vista de administradores
  const handleVolver = () => {
    navigate("/admins");
  };

  // Función que maneja el envío del formulario
  const handleGuardar = async (e) => {
    e.preventDefault(); // Previene el comportamiento por defecto del formulario

    const actionText = isEditing ? "actualizar" : "agregar";
    const resultado = await Swal.fire({
      title: "¿Confirmar?",
      text: `¿Desea ${actionText} este administrador?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Sí",
      cancelButtonText: "No",
    });

    if (resultado.isConfirmed) {
      try {
        const payload = {
          name: formData.name,
          lastName: formData.lastName,
          phone: formData.phone,
          email: formData.email
        };

        if (!isEditing || formData.password) {
          payload.password = formData.password;
        }

        if (isEditing) {
          await axios.put(`http://localhost:4000/api/admins/${id}`, payload, {
            withCredentials: true
          });
        } else {
          await axios.post("http://localhost:4000/api/admins", payload, {
            withCredentials: true
          });
        }

        await Swal.fire({
          title: isEditing ? "¡Administrador actualizado!" : "¡Administrador agregado!",
          icon: "success",
          confirmButtonText: "De acuerdo",
          confirmButtonColor: "#3085d6"
        });

        navigate("/admins");
      } catch (error) {
        console.error("Error al guardar administrador:", error);
        Swal.fire({
          title: "Error",
          text: error?.response?.data?.message || "No se pudo guardar el administrador",
          icon: "error"
        });
      }
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen w-full px-6 py-6">
      {/* Botón para volver al menú principal */}
      <div>
        <button
          onClick={handleVolver}
          className="flex items-center text-gray-600 hover:text-gray-800"
        >
          <ChevronDown className="transform rotate-90" size={20} />
          <span className="ml-2 text-sm">Volver al menú principal</span>
        </button>
      </div>

      {/* Contenedor principal del formulario */}
      <div className="flex justify-center mt-16">
        <div className="w-full max-w-4xl">
          <h2 className="text-2xl font-semibold mb-8">
            {isEditing ? "Editar administrador" : "Agregar administradores"}
          </h2>

          {/* Formulario con dos columnas en pantallas medianas */}
          <form onSubmit={handleGuardar} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Campo: Nombre */}
            <div>
              <label className="block text-sm mb-1">Nombre</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Introduzca el nombre del administrador"
                className="w-full border border-gray-300 rounded p-2 text-sm"
                required
              />
            </div>

            {/* Campo: Apellido */}
            <div>
              <label className="block text-sm mb-1">Apellido</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Introduzca el apellido del administrador"
                className="w-full border border-gray-300 rounded p-2 text-sm"
                required
              />
            </div>

            {/* Campo: Teléfono */}
            <div>
              <label className="block text-sm mb-1">Número de teléfono</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="****"
                className="w-full border border-gray-300 rounded p-2 text-sm"
                required
              />
            </div>

            {/* Campo: Correo */}
            <div>
              <label className="block text-sm mb-1">Correo</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Introducir el correo del administrador"
                className="w-full border border-gray-300 rounded p-2 text-sm"
                required
              />
            </div>

            {/* Campo: Contraseña */}
            <div>
              <label className="block text-sm mb-1">Contraseña</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder={isEditing ? "Dejar en blanco para mantener" : "Introducir contraseña"}
                className="w-full border border-gray-300 rounded p-2 text-sm"
                required={!isEditing}
              />
            </div>

            {/* Botón para enviar el formulario */}
            <div className="col-span-1 md:col-span-2 flex justify-center mt-4">
              <button
                type="submit"
                className="bg-teal-500 hover:bg-teal-600 text-white rounded-full py-2 px-6 text-sm transition-colors"
              >
                Guardar información
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
