import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { useAuth } from "../Context/AuthToken"; // importa tu hook del contexto
import Button from "../components/Button";
import TextBox from "../components/TextBox";
import PasswordBox from "../components/PasswordTextBox";
import Logo from "../images/logo.jpg";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "", form: "" });
  const navigate = useNavigate();
  const { login } = useAuth();  // accede al método login del contexto

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({ email: "", password: "", form: "" });

    let hasError = false;
    if (!email) {
      hasError = true;
      setErrors((prev) => ({ ...prev, email: "El correo es obligatorio." }));
    }

    if (!password) {
      hasError = true;
      setErrors((prev) => ({ ...prev, password: "La contrasena es obligatoria." }));
    }

    if (hasError) {
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrors((prev) => ({ ...prev, email: "Ingresa un correo valido." }));
      return;
    }

    setIsLoading(true);

    try {
      const success = await login(email, password);  // usa el login del contexto
      if (success) {
        toast.success("Inicio de sesión exitoso.");
        navigate("/dashboard");
      } else {
        setErrors((prev) => ({ ...prev, form: "Usuario o contrasena incorrectos." }));
      }
    } catch (error) {
      console.error("Error en login:", error);
      setErrors((prev) => ({ ...prev, form: "Error al iniciar sesion." }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white font-poppins">
      <img src={Logo} alt="Logo" className="w-40 mb-6" />
      <h2 className="text-2xl font-bold mb-1">INICIO DE SESIÓN</h2>
      <span className="text-gray-500 mb-6">Administrador</span>

      <form className="w-full max-w-sm flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="mb-2">
          <label className="block text-gray-700 mb-1 font-medium">Correo</label>
          <TextBox
            type="email"
            placeholder="Introduce tu correo"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors((prev) => ({ ...prev, email: "", form: "" }));
            }}
          />
          {errors.email ? (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          ) : null}
        </div>
        <div className="mb-3">
          <label className="block text-gray-700 mb-1 font-medium">Contraseña</label>
          <PasswordBox
            placeholder="********"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErrors((prev) => ({ ...prev, password: "", form: "" }));
            }}
          />
          {errors.password ? (
            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
          ) : null}
        </div>
        {errors.form ? (
          <div className="text-red-500 text-sm">{errors.form}</div>
        ) : null}
        <div className="flex items-center justify-between text-sm text-gray-600">
          <label className="flex items-center">
            <input type="checkbox" className="mr-1" />
            Recordar usuario
          </label>
        </div>
        <Button text={isLoading ? "Cargando..." : "Iniciar sesión"} onClick={handleSubmit} disabled={isLoading} />
      </form>

      <a href="#" className="mt-6 text-gray-500 text-sm hover:underline">
        Términos y condiciones
      </a>
    </div>
  );
};

export default Login;
