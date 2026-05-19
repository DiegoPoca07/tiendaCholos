import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import RecoveryLayout from "../../components/PasswordRecovery/RecoveryLayout";
import RequestForm from "../../components/PasswordRecovery/RequestForm";
import { usePasswordRecovery } from "../../hooks/usePasswordRecovery";

const Request = () => {
  const [email, setEmail] = useState(sessionStorage.getItem("recoveryEmail") || "");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  const { requestReset } = usePasswordRecovery();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("El correo es obligatorio.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Ingresa un correo valido.");
      return;
    }

    setIsSubmitting(true);
    const result = await requestReset(email);
    setIsSubmitting(false);

    if (result.success) {
      sessionStorage.setItem("recoveryEmail", email);
      toast.success("Se envio el correo.");
      navigate("/verify-code");
    } else {
      setError(result.message || "No se pudo enviar el correo.");
    }
  };

  return (
    <RecoveryLayout
      title="Recuperar cuenta"
      subtitle="Ingresa tu correo para recibir el codigo de verificacion"
    >
      <RequestForm
        email={email}
        onEmailChange={(e) => setEmail(e.target.value)}
        onSubmit={handleSubmit}
        error={error}
        isSubmitting={isSubmitting}
      />
    </RecoveryLayout>
  );
};

export default Request;
