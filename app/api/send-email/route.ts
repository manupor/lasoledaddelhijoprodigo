import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  const { name, email } = await req.json();

  if (!name || !email) {
    return NextResponse.json({ error: "Nombre y correo son requeridos." }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"La Soledad del Hijo Pródigo" <${process.env.SMTP_USER}>`,
      to: "hola@lasoledaddelhijoprodigo.com",
      subject: "Nueva solicitud de descarga",
      html: `
        <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #1a1a2e; background: #f9f6ef; padding: 40px; border-top: 4px solid #C8A96B;">
          <h2 style="font-size: 24px; font-weight: 400; color: #C8A96B; margin-bottom: 8px;">Nueva solicitud de descarga</h2>
          <p style="font-size: 14px; color: #666; margin-bottom: 32px; font-style: italic;">La Soledad del Hijo Pródigo</p>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 12px 0; border-bottom: 1px solid #e0d9cc; font-size: 13px; color: #888; width: 120px;">Nombre</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #e0d9cc; font-size: 15px; font-weight: 500;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 12px 0; font-size: 13px; color: #888;">Correo</td>
              <td style="padding: 12px 0; font-size: 15px;"><a href="mailto:${email}" style="color: #C8A96B;">${email}</a></td>
            </tr>
          </table>
          <p style="margin-top: 32px; font-size: 12px; color: #aaa; border-top: 1px solid #e0d9cc; padding-top: 16px;">
            Enviado desde lasoledaddelhijoprodigo.com
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "No se pudo enviar el correo." }, { status: 500 });
  }
}
