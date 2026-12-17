/**
 * Protección básica de los formularios: honeypot, límite de envíos por IP y
 * validación de adjuntos. El límite vive en memoria de cada instancia
 * serverless (best-effort): frena ráfagas simples, no ataques distribuidos.
 * Para algo más fuerte, usar Cloudflare Turnstile o Upstash Ratelimit.
 */

export const HONEYPOT_FIELD = "website_url";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const hits = new Map<string, number[]>();

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_REQUESTS;
}

// Vercel rechaza cuerpos de más de ~4,5 MB; se deja margen para el resto del formulario.
export const MAX_FILE_BYTES = 4 * 1024 * 1024;
const ALLOWED_FILE_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/webp"];

export function validateAttachment(file: File): string | null {
  if (file.size > MAX_FILE_BYTES) return "El archivo supera los 4 MB.";
  if (!ALLOWED_FILE_TYPES.includes(file.type)) return "Formato de archivo no permitido. Use PDF, JPG, PNG o WebP.";
  return null;
}

export function safeFilename(name: string): string {
  const cleaned = name.replace(/[^\w.\- ]+/g, "_").slice(0, 120);
  return cleaned || "adjunto";
}
