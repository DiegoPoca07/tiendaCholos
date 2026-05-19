import nodemailer from "nodemailer";
import { buildPasswordResetEmail } from "./emailTemplates.js";

const createTransporter = () => {
  const {
    MAIL_HOST,
    MAIL_PORT,
    MAIL_USER,
    MAIL_PASS,
    MAIL_FROM,
    MAIL_SECURE,
    MAIL_SERVICE,
    USER_EMAIL,
    USER_PASS,
    FRONTEND_URL
  } = process.env;

  const user = MAIL_USER || USER_EMAIL;
  const pass = MAIL_PASS || USER_PASS;
  const from = MAIL_FROM || user;

  if (MAIL_HOST || MAIL_PORT) {
    if (!MAIL_HOST || !MAIL_PORT || !user || !pass) {
      throw new Error("Faltan variables de entorno de correo");
    }

    const transporter = nodemailer.createTransport({
      host: MAIL_HOST,
      port: Number(MAIL_PORT),
      secure: MAIL_SECURE === "true",
      auth: {
        user,
        pass
      }
    });

    return { transporter, from, frontendUrl: FRONTEND_URL };
  }

  if (!user || !pass) {
    throw new Error("Faltan variables de entorno de correo");
  }

  const transporter = nodemailer.createTransport({
    service: MAIL_SERVICE || "gmail",
    auth: {
      user,
      pass
    }
  });

  return { transporter, from, frontendUrl: FRONTEND_URL };
};

export const sendPasswordResetEmail = async ({ to, name, token, expiresMinutes }) => {
  const { transporter, from, frontendUrl } = createTransporter();
  const { subject, text, html } = buildPasswordResetEmail({
    name,
    token,
    expiresMinutes,
    frontendUrl
  });

  await transporter.sendMail({
    from,
    to,
    subject,
    text,
    html
  });
};
