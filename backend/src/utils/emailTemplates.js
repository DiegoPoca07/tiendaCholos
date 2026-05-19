export const buildPasswordResetEmail = ({ name, token, expiresMinutes, frontendUrl }) => {
  const safeName = name || "Cliente";
  const baseUrl = frontendUrl || "http://localhost:5173";

  return {
    subject: "Recuperacion de contrasena - Cholo's",
    text: `Hola ${safeName},\n\nTu codigo de verificacion de 6 digitos es: ${token}\n\nEste codigo vence en ${expiresMinutes} minutos.\n\nIngresa el codigo en la pantalla de recuperacion.\n\nSi no solicitaste este cambio, ignora este correo.`,
    html: `
      <div style="background:#f6f6f6;padding:24px;font-family:Arial,sans-serif;color:#111;">
        <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,0.08);">
          <div style="background:#111;padding:20px 24px;">
            <h1 style="margin:0;color:#fff;font-size:20px;letter-spacing:1px;">CHOLO'S</h1>
          </div>
          <div style="padding:24px;">
            <p style="margin:0 0 12px;font-size:14px;color:#333;">Hola ${safeName},</p>
            <p style="margin:0 0 16px;font-size:14px;color:#333;">Recibimos tu solicitud para restablecer la contrasena.</p>
            <div style="background:#f2f2f2;border-radius:10px;padding:16px;text-align:center;margin:16px 0;">
              <p style="margin:0;font-size:12px;color:#666;">Tu codigo de verificacion</p>
              <p style="margin:8px 0 0;font-size:22px;letter-spacing:4px;font-weight:bold;color:#111;">${token}</p>
            </div>
            <p style="margin:0 0 16px;font-size:12px;color:#666;">Este codigo vence en ${expiresMinutes} minutos. Copialo y pegalo en la app.</p>
            <p style="margin:16px 0 0;font-size:12px;color:#777;">Si no solicitaste este cambio, ignora este correo.</p>
          </div>
        </div>
        <p style="text-align:center;font-size:11px;color:#999;margin-top:12px;">Cholo's - El estilo que pisa fuerte</p>
      </div>
    `
  };
};
