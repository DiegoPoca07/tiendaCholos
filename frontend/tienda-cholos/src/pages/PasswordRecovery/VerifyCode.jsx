import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import RecoveryLayout from "../../components/PasswordRecovery/RecoveryLayout";
import VerifyForm from "../../components/PasswordRecovery/VerifyForm";
import { usePasswordRecovery } from "../../hooks/usePasswordRecovery";

const VerifyCode = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { verifyToken } = usePasswordRecovery();
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const email = location.state?.email || sessionStorage.getItem("recoveryEmail") || "";

  useEffect(() => {
    if (!email) {
      navigate("/recovery");
    }
  }, [email, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!token) {
      setError("El codigo es obligatorio.");
      return;
    }

    if (!/^\d{6}$/.test(token)) {
      setError("El codigo debe tener 6 digitos.");
      return;
    }

    setIsSubmitting(true);
    const result = await verifyToken(email, token);
    setIsSubmitting(false);

    if (result.success) {
      sessionStorage.setItem("recoveryToken", token);
      toast.success("Codigo verificado.");
      navigate("/new-password", { state: { email, token } });
    } else {
      setError(result.message || "Codigo invalido.");
    }
  };

  const handlePasteCode = async () => {
    setError("");
    try {
      const clipboardText = await navigator.clipboard.readText();
      const digits = (clipboardText || "").replace(/\D/g, "").slice(0, 6);
      if (!digits) {
        setError("No se encontro un codigo en el portapapeles.");
        return;
      }
      setToken(digits);
    } catch (error) {
      setError("No se pudo leer el portapapeles.");
    }
  };

  return (
    <RecoveryLayout
      title="Verificar codigo"
      subtitle="Revisa tu correo y escribe el codigo recibido"
    >
      <VerifyForm
        email={email}
        token={token}
        onTokenChange={(e) => {
          const digits = e.target.value.replace(/\D/g, "").slice(0, 6);
          setToken(digits);
        }}
        onSubmit={handleSubmit}
        onPasteCode={handlePasteCode}
        error={error}
        isSubmitting={isSubmitting}
      />
    </RecoveryLayout>
  );
};

export default VerifyCode;
