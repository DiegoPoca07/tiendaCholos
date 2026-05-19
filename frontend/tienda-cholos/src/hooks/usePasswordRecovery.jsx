import axios from "axios";

export const usePasswordRecovery = () => {
  const requestReset = async (email) => {
    try {
      const response = await axios.post(
        "http://localhost:4000/api/password-reset/request",
        { email },
        { withCredentials: true }
      );
      return { success: true, message: response.data?.message };
    } catch (error) {
      return {
        success: false,
        message: error?.response?.data?.message || "No se pudo enviar el correo.",
        retryAfter: error?.response?.data?.retryAfter
      };
    }
  };

  const verifyToken = async (email, token) => {
    try {
      const response = await axios.post(
        "http://localhost:4000/api/password-reset/verify",
        { email, token },
        { withCredentials: true }
      );
      return { success: true, message: response.data?.message };
    } catch (error) {
      return {
        success: false,
        message: error?.response?.data?.message || "Token invalido."
      };
    }
  };

  const resetPassword = async (email, token, newPassword) => {
    try {
      const response = await axios.post(
        "http://localhost:4000/api/password-reset/reset",
        { email, token, newPassword },
        { withCredentials: true }
      );
      return { success: true, message: response.data?.message };
    } catch (error) {
      return {
        success: false,
        message: error?.response?.data?.message || "No se pudo cambiar la contrasena."
      };
    }
  };

  return { requestReset, verifyToken, resetPassword };
};
