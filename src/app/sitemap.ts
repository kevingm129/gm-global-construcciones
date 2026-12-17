import type { MetadataRoute } from "next";
import { projects, serviceCategories } from "@/lib/data";

const SITE_URL = "https://www.gmglobalconstrucciones.co";

/**
 * Rutas reales del MVP (docs/ARQUITECTURA-INFORMACION.md §1). No incluye
 * /recursos/[slug]: es un placeholder sin slugs ni contenido real
 * (ver robots: noindex en esa página).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/empresa`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/servicios`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/inspeccion-inmuebles`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/inspeccion-inmuebles/compradores`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/inspeccion-inmuebles/constructoras`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/proyectos`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/constructoras`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contacto`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/cotizacion`, changeFrequency: "yearly", priority: 0.9 },
    { url: `${SITE_URL}/politica-de-datos`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/selector`, changeFrequency: "monthly", priority: 0.7 },
  ];

  const categoryRoutes: MetadataRoute.Sitemap = serviceCategories.map((cat) => ({
    url: `${SITE_URL}/servicios/${cat.slug}`,
   
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/proyectos/${project.slug}`,
   
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...categoryRoutes, ...projectRoutes];
}
