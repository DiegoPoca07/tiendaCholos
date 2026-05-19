import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import RecoveryLayout from "../../components/PasswordRecovery/RecoveryLayout";
import NewPasswordForm from "../../components/PasswordRecovery/NewPasswordForm";
import { usePasswordRecovery } from "../../hooks/usePasswordRecovery";

const NewPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { resetPassword } = usePasswordRecovery();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const email = location.state?.email || sessionStorage.getItem("recoveryEmail") || "";
  const token = location.state?.token || sessionStorage.getItem("recoveryToken") || "";

  useEffect(() => {
    if (!email || !token) {
      navigate("/recovery");
    }
  }, [email, token, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!password || !confirmPassword) {
      setError("Completa ambos campos.");
      return;
    }

    if (password.length < 8) {
      setError("La contrasena debe tener al menos 8 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contrasenas no coinciden.");
      return;
    }

    setIsSubmitting(true);
    const result = await resetPassword(email, token, password);
    setIsSubmitting(false);

    if (result.success) {
      sessionStorage.removeItem("recoveryEmail");
      sessionStorage.removeItem("recoveryToken");
      toast.success("Contrasena actualizada.");
      navigate("/login");
    } else {
      setError(result.message || "No se pudo actualizar la contrasena.");
    }
  };

  return (
    <RecoveryLayout
      title="Nueva contrasena"
      subtitle="Crea una nueva contrasena segura para tu cuenta"
    >
      <NewPasswordForm
        password={password}
        confirmPassword={confirmPassword}
        onPasswordChange={(e) => setPassword(e.target.value)}
        onConfirmChange={(e) => setConfirmPassword(e.target.value)}
        onSubmit={handleSubmit}
        error={error}
        isSubmitting={isSubmitting}
      />
    </RecoveryLayout>
  );
};

export default NewPassword;
