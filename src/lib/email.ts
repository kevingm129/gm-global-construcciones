import { company } from "@/lib/data";

const RESEND_ENDPOINT = "https://api.resend.com/emails";

export type EmailAttachment = { filename: string; content: string };

/**
 * Envía un correo real vía Resend (https://resend.com) si RESEND_API_KEY
 * está configurada. Si no lo está, lanza un error explícito — a
 * diferencia del sitio original, esta API nunca reporta éxito sin haber
 * intentado un envío real (ver hallazgo en docs/AUDITORIA-TECNICA.md §6).
 *
 * Configuración pendiente en producción: variables de entorno
 * RESEND_API_KEY y RESEND_FROM (remitente verificado en Resend), y
 * RESEND_TO (buzón de destino, por defecto el correo de info@).
 */
export async function sendNotificationEmail({
  subject,
  html,
  replyTo,
  attachments,
}: {
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: EmailAttachment[];
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  const to = process.env.RESEND_TO ?? company.emails[0];

  if (!apiKey || !from) {
    throw new Error(
      "Envío de correo no configurado: faltan las variables de entorno RESEND_API_KEY y/o RESEND_FROM."
    );
  }

  const res = await fetch(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      html,
      reply_to: replyTo,
      attachments,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Resend respondió ${res.status}: ${body}`);
  }
}

/** Constancia del consentimiento (Ley 1581 de 2012) que viaja con cada solicitud. */
export function consentNotice(): string {
  const fecha = new Date().toLocaleString("es-CO", { timeZone: "America/Bogota", dateStyle: "long", timeStyle: "short" });
  return `<p style="color:#666;font-size:12px">Autorización de tratamiento de datos personales (Ley 1581 de 2012) aceptada por el titular el ${escapeHtml(fecha)} (hora de Colombia), mediante la casilla del formulario web, con el texto vigente de /politica-de-datos.</p>`;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
