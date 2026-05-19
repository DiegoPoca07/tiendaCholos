import crypto from "crypto";
import bcrypt from "bcryptjs";
import customersModel from "../models/customers.js";
import { sendPasswordResetEmail } from "../utils/mailer.js";

const passwordResetController = {};

const TOKEN_EXPIRES_MINUTES = 15;

passwordResetController.requestReset = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "El correo es obligatorio." });
    }

    const customer = await customersModel.findOne({ mail: email });
    if (!customer) {
      return res.status(404).json({ message: "Correo no registrado." });
    }

    const now = Date.now();

    const token = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    customer.resetPasswordToken = tokenHash;
    customer.resetPasswordExpires = new Date(now + TOKEN_EXPIRES_MINUTES * 60 * 1000);
    await customer.save();

    await sendPasswordResetEmail({
      to: email,
      name: customer.name,
      token,
      expiresMinutes: TOKEN_EXPIRES_MINUTES
    });

    return res.status(200).json({ message: "Correo enviado." });
  } catch (error) {
    console.error("Error en requestReset:", error);
    return res.status(500).json({ message: "No se pudo enviar el correo." });
  }
};

passwordResetController.verifyToken = async (req, res) => {
  try {
    const { email, token } = req.body;

    if (!email || !token) {
      return res.status(400).json({ message: "Datos incompletos." });
    }

    const customer = await customersModel.findOne({ mail: email });
    if (!customer || !customer.resetPasswordToken) {
      return res.status(400).json({ message: "Token invalido." });
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const isTokenMatch = tokenHash === customer.resetPasswordToken;

    if (!isTokenMatch) {
      return res.status(401).json({ message: "Token invalido." });
    }

    if (!customer.resetPasswordExpires || customer.resetPasswordExpires < new Date()) {
      return res.status(401).json({ message: "Token expirado." });
    }

    return res.status(200).json({ message: "Token valido." });
  } catch (error) {
    console.error("Error en verifyToken:", error);
    return res.status(500).json({ message: "No se pudo verificar." });
  }
};

passwordResetController.resetPassword = async (req, res) => {
  try {
    const { email, token, newPassword } = req.body;

    if (!email || !token || !newPassword) {
      return res.status(400).json({ message: "Datos incompletos." });
    }

    if (newPassword.length < 8) {
      return res.status(400).json({ message: "La contrasena es muy corta." });
    }

    const customer = await customersModel.findOne({ mail: email });
    if (!customer || !customer.resetPasswordToken) {
      return res.status(400).json({ message: "Token invalido." });
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    const isTokenMatch = tokenHash === customer.resetPasswordToken;

    if (!isTokenMatch) {
      return res.status(401).json({ message: "Token invalido." });
    }

    if (!customer.resetPasswordExpires || customer.resetPasswordExpires < new Date()) {
      return res.status(401).json({ message: "Token expirado." });
    }

    customer.password = await bcrypt.hash(newPassword, 10);
    customer.resetPasswordToken = undefined;
    customer.resetPasswordExpires = undefined;
    customer.resetPasswordRequestedAt = undefined;
    await customer.save();

    return res.status(200).json({ message: "Contrasena actualizada." });
  } catch (error) {
    console.error("Error en resetPassword:", error);
    return res.status(500).json({ message: "No se pudo actualizar la contrasena." });
  }
};

export default passwordResetController;
