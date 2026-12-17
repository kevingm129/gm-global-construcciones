import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-primary">Error 404</p>
      <h1 className="mt-3 text-3xl text-text-heading">Página no encontrada</h1>
      <p className="mt-4 text-text-muted">
        La página que busca no existe o fue movida. Puede volver al inicio o escribirnos directamente.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href="/">Volver al inicio</Button>
        <Button href="/contacto" variant="outline">
          Contacto
        </Button>
      </div>
    </section>
  );
}
