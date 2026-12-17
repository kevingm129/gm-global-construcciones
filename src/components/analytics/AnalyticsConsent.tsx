"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { GoogleAnalytics } from "./GoogleAnalytics";
import { MetaPixel } from "./MetaPixel";

/**
 * Consentimiento de cookies de medición y publicidad (GA4 / Meta Pixel).
 * Nada se carga hasta que la persona acepta; la decisión queda en localStorage.
 * Si no hay IDs configurados, este componente no muestra nada.
 */
const KEY = "gm-cookie-consent";
type Consent = "granted" | "denied" | null;

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function readConsent(): Consent {
  try {
    const value = localStorage.getItem(KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

function writeConsent(value: Consent) {
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {
    /* almacenamiento no disponible: la decisión solo vale para esta visita */
  }
  listeners.forEach((listener) => listener());
}

export function AnalyticsConsent({ gaId, metaPixelId }: { gaId?: string; metaPixelId?: string }) {
  const consent = useSyncExternalStore<Consent | "server">(subscribe, readConsent, () => "server");

  if ((!gaId && !metaPixelId) || consent === "server") return null;

  return (
    <>
      {consent === "granted" && gaId && <GoogleAnalytics measurementId={gaId} />}
      {consent === "granted" && metaPixelId && <MetaPixel pixelId={metaPixelId} />}

      {consent === null && (
        <div
          role="region"
          aria-label="Preferencias de cookies"
          className="fixed bottom-4 left-4 right-24 z-50 max-w-md border border-border-default bg-white p-5 shadow-[var(--shadow-lg)] sm:right-auto"
        >
          <p className="text-sm text-text-body">
            Usamos cookies de medición y publicidad (Google y Meta) para entender cómo se usa el sitio y medir
            campañas. Solo se activan si usted las acepta.{" "}
            <Link href="/politica-de-datos" className="underline hover:text-teal-700">
              Más información
            </Link>
          </p>
          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={() => writeConsent("denied")}
              className="border border-brand-primary px-4 py-2 text-xs font-bold uppercase tracking-wide text-teal-700 transition-colors duration-[250ms] hover:bg-brand-primary hover:text-[var(--dark)]"
            >
              Rechazar
            </button>
            <button
              type="button"
              onClick={() => writeConsent("granted")}
              className="bg-[image:var(--gradient-brand)] px-4 py-2 text-xs font-bold uppercase tracking-wide text-[var(--dark)] transition-opacity duration-[250ms] hover:opacity-90"
            >
              Aceptar
            </button>
          </div>
        </div>
      )}
    </>
  );
}

/** Enlace del pie de página para cambiar la decisión; recarga para descargar los scripts ya cargados. */
export function CookiePreferencesLink({ className }: { className?: string }) {
  if (!process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && !process.env.NEXT_PUBLIC_META_PIXEL_ID) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        writeConsent(null);
        window.location.reload();
      }}
    >
      Preferencias de cookies
    </button>
  );
}
