import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, WifiOff } from "lucide-react";

export const metadata: Metadata = {
  title: "Sin conexión",
  description: "Abre tu cartera personal guardada en este dispositivo.",
};

export default function OfflinePage() {
  return (
    <main
      id="contenido-principal"
      className="mx-auto flex w-full max-w-lg flex-1 items-center px-4 py-12 sm:px-6"
    >
      <section className="w-full rounded-[2rem] border border-line bg-surface p-8 text-center shadow-[0_20px_60px_rgba(40,36,31,0.08)] sm:p-10">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-amber-soft text-amber-ink">
          <WifiOff className="size-6" strokeWidth={1.8} aria-hidden="true" />
        </span>
        <p className="mt-5 text-[10px] font-extrabold uppercase tracking-[0.22em] text-amber-ink">
          Modo sin conexión
        </p>
        <h1 className="mt-2 text-3xl text-text">Tus datos siguen contigo</h1>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
          No se pudo abrir esta ruta nueva sin internet, pero tu cartera principal y tus
          movimientos locales siguen disponibles offline.
        </p>
        <div className="mt-7 flex justify-center">
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-btn-emerald px-6 py-2.5 text-sm font-bold text-btn-emerald-fg transition-colors duration-150 hover:bg-btn-emerald-hover"
          >
            Ir a mi cartera
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
