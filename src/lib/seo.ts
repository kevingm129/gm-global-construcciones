import type { Metadata } from "next";
import { company } from "@/lib/data";

/**
 * Next.js combina la metadata de forma superficial: si una página define
 * `openGraph`, reemplaza por completo el del layout. Por eso cada página
 * debe declarar su propio Open Graph completo (título, url, imagen...) —
 * si no, al compartirla se muestra el título y la URL de la home.
 */
export const baseOpenGraph = {
  siteName: company.shortName,
  images: ["/images/og-image.jpg"],
  locale: "es_CO",
  type: "website" as const,
};

export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      title: `${title} | ${company.shortName}`,
      description,
      url: path,
      ...(image ? { images: [image] } : {}),
    },
  };
}
