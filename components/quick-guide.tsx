"use client";

import { useEffect } from "react";
import { BellRing, Calculator, HelpCircle, ListPlus, WifiOff, X } from "lucide-react";

interface QuickGuideToggleProps {
  open: boolean;
  onToggle: () => void;
}

export function QuickGuideToggle({ open, onToggle }: QuickGuideToggleProps) {
  return (
    <button
      id="quick-guide-toggle"
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="quick-guide-panel"
      className={[
        "motion-press inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-bold",
        open
          ? "border-emerald/40 bg-emerald-soft text-emerald-ink"
          : "border-line-strong bg-surface text-muted hover:bg-panel hover:text-text",
      ].join(" ")}
    >
      <HelpCircle className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
      <span>Cómo usar</span>
    </button>
  );
}

interface QuickGuidePanelProps {
  hasMovements: boolean;
  onClose: () => void;
  onLoadSample: () => void;
}

export function QuickGuidePanel({
  hasMovements,
  onClose,
  onLoadSample,
}: QuickGuidePanelProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <section
      id="quick-guide-panel"
      role="dialog"
      aria-label="Guía rápida de uso"
      className="motion-curtain-in absolute left-0 right-0 top-full z-30 mt-3 rounded-[1.8rem] border border-line bg-surface p-4 shadow-[0_20px_50px_rgba(40,36,31,0.12)] sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-extrabold text-text">Cómo funciona MisGastos</h2>
          <p className="mt-0.5 text-[13px] text-muted">
            Cartera privada sin cuenta ni internet: registra movimientos y vigila tu límite.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar guía de uso"
          className="motion-press inline-flex size-11 -mr-1.5 -mt-1.5 items-center justify-center rounded-xl text-muted hover:bg-surface hover:text-text"
        >
          <X className="size-4" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      <dl className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="rounded-2xl bg-canvas p-3">
          <dt className="flex items-center gap-2 text-[13px] font-bold text-text">
            <Calculator className="size-4 shrink-0 text-emerald-ink" strokeWidth={2} aria-hidden="true" />
            <span>Saldo en tiempo real</span>
          </dt>
          <dd className="mt-1 text-[13px] leading-snug text-muted">
            Suma presupuesto + ingresos y resta egresos. La barra mide gastos contra tu límite.
          </dd>
        </div>

        <div className="rounded-2xl bg-canvas p-3">
          <dt className="flex items-center gap-2 text-[13px] font-bold text-text">
            <WifiOff className="size-4 shrink-0 text-emerald-ink" strokeWidth={2} aria-hidden="true" />
            <span>100% offline local</span>
          </dt>
          <dd className="mt-1 text-[13px] leading-snug text-muted">
            Tus datos viven en <code className="font-mono text-xs">localStorage</code> y la app
            funciona en modo avión.
          </dd>
        </div>

        <div className="rounded-2xl bg-canvas p-3">
          <dt className="flex items-center gap-2 text-[13px] font-bold text-text">
            <BellRing className="size-4 shrink-0 text-amber-ink" strokeWidth={2} aria-hidden="true" />
            <span>Alertas SW 80% / 100%</span>
          </dt>
          <dd className="mt-1 text-[13px] leading-snug text-muted">
            Activa alertas arriba para avisos nativos únicos y respalda en CSV/JSON abajo.
          </dd>
        </div>
      </dl>

      <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
        {!hasMovements ? (
          <button
            type="button"
            onClick={() => {
              onLoadSample();
              onClose();
            }}
            className="motion-press inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-surface px-4 py-2 text-[13px] font-bold text-text hover:bg-emerald-soft/40"
          >
            <ListPlus className="size-4 text-emerald-ink" strokeWidth={2} aria-hidden="true" />
            <span>Cargar ejemplo</span>
          </button>
        ) : null}

        <button
          type="button"
          onClick={onClose}
          className="motion-press inline-flex min-h-11 items-center rounded-full bg-btn-emerald px-5 py-2 text-[13px] font-bold text-btn-emerald-fg hover:bg-btn-emerald-hover"
        >
          Entendido
        </button>
      </div>
    </section>
  );
}
