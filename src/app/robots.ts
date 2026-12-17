import type { MetadataRoute } from "next";

const SITE_URL = "https://www.gmglobalconstrucciones.co";

/**
 * Rastreadores de buscadores y asistentes de IA a los que se permite el acceso
 * explícito. Un grupo con nombre propio tiene prioridad sobre el grupo `*`,
 * por eso cada uno repite la exclusión de /api/.
 *
 * - Búsqueda y respuestas con navegación (aparecer citado en las respuestas):
 *   OAI-SearchBot y ChatGPT-User (OpenAI), Claude-SearchBot y Claude-User
 *   (Anthropic), PerplexityBot y Perplexity-User, Googlebot, Bingbot
 *   (ChatGPT se apoya en el índice de Bing).
 * - Entrenamiento de modelos (que el modelo "conozca" a la empresa): GPTBot,
 *   ClaudeBot, Google-Extended, Applebot-Extended. Si algún día se quiere
 *   excluirlos, basta con moverlos a `BLOCKED_AI_BOTS`.
 */
const AI_SEARCH_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Googlebot",
  "Bingbot",
];

const AI_TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"];

/** Rastreadores a los que se les niega todo el sitio (vacío por ahora). */
const BLOCKED_AI_BOTS: string[] = [];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      ...[...AI_SEARCH_BOTS, ...AI_TRAINING_BOTS].map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/api/"],
      })),
      ...BLOCKED_AI_BOTS.map((userAgent) => ({ userAgent, disallow: "/" })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
