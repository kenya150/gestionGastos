"use client";

import type { ReactNode } from "react";
import {
  LayoutDashboard,
  ListOrdered,
  PlusCircle,
  SlidersHorizontal,
} from "lucide-react";
import { Header } from "@/components/header";
import { formatCurrency } from "@/lib/format";
import type { AppSection, FinanceSummary } from "@/lib/types";

interface NavItem {
  id: AppSection;
  label: string;
  mobileLabel: string;
  ariaLabel: string;
  description: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  {
    id: "resumen",
    label: "Resumen",
    mobileLabel: "Inicio",
    ariaLabel: "Resumen financiero",
    description: "Panorama general y saldo",
  },
  {
    id: "registrar",
    label: "Registrar",
    mobileLabel: "Nuevo",
    ariaLabel: "Registrar movimiento",
    description: "Nuevo gasto o ingreso",
  },
  {
    id: "movimientos",
    label: "Movimientos",
    mobileLabel: "Lista",
    ariaLabel: "Historial de movimientos",
    description: "Filtros y edición",
  },
  {
    id: "presupuesto",
    label: "Presupuesto y Datos",
    mobileLabel: "Ajustes",
    ariaLabel: "Presupuesto, alertas y respaldo",
    description: "Límite, SW y exportación",
  },
];

function SectionIcon({ id }: { id: AppSection }) {
  if (id === "resumen") {
    return <LayoutDashboard className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />;
  }
  if (id === "registrar") {
    return <PlusCircle className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />;
  }
  if (id === "movimientos") {
    return <ListOrdered className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />;
  }
  return <SlidersHorizontal className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />;
}

interface AppShellProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  movementCount: number;
  isEditingMovement: boolean;
  summary: FinanceSummary;
  headerActions: ReactNode;
  children: ReactNode;
}

export function AppShell({
  activeSection,
  onSelectSection,
  movementCount,
  isEditingMovement,
  summary,
  headerActions,
  children,
}: AppShellProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header wide actions={headerActions} />

      <div className="mx-auto grid w-full max-w-[90rem] flex-1 grid-cols-1 gap-5 px-4 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-9 lg:px-8">
        <aside className="sticky top-[5.75rem] hidden h-[calc(100dvh-6.5rem)] flex-col py-7 lg:flex">
          <p className="mb-3 px-3 text-[10px] font-extrabold uppercase tracking-[0.2em] text-muted">
            Tu espacio
          </p>
          <nav aria-label="Menú de secciones" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  data-testid={`nav-desktop-${item.id}`}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "motion-press group flex min-h-[3.6rem] items-center gap-3 rounded-2xl px-3.5 text-left text-sm font-semibold transition-colors",
                    active
                      ? "bg-text text-surface shadow-sm"
                      : "text-muted hover:bg-surface hover:text-text",
                  ].join(" ")}
                >
                  <span className={[
                    "flex size-9 shrink-0 items-center justify-center rounded-xl",
                    active ? "bg-btn-emerald text-btn-emerald-fg" : "bg-panel text-muted group-hover:text-text",
                  ].join(" ")}>
                    <SectionIcon id={item.id} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate">
                      {item.id === "registrar" && isEditingMovement
                        ? "Editando"
                        : item.label}
                    </span>
                    <span className={active ? "mt-0.5 block text-[11px] font-medium text-surface/65" : "mt-0.5 block text-[11px] font-medium text-muted"}>
                      {item.description}
                    </span>
                  </span>
                  {item.id === "movimientos" ? (
                    <span className={active ? "rounded-lg bg-surface/15 px-2 py-1 text-xs tabular-nums" : "rounded-lg bg-panel px-2 py-1 text-xs tabular-nums"}>
                      {movementCount}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto rounded-[1.65rem] bg-[#2b2822] p-4 text-[#fffaf3] shadow-[0_16px_38px_rgba(40,36,31,0.12)]">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
              Saldo disponible
            </p>
            <p className="mt-2 break-all text-2xl font-semibold tracking-tight tabular-nums">
              {formatCurrency(summary.availableBalanceCents)}
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs">
              <span className="text-white/60">Presupuesto</span>
              <span className="font-semibold tabular-nums">
                {formatCurrency(summary.budgetLimitCents)}
              </span>
            </div>
            <div className="mt-3 flex items-center gap-2 text-[11px] font-semibold text-white/65">
              <span className="size-2 rounded-full bg-[#d5a45f]" />
              Datos guardados en este dispositivo
            </div>
          </div>
        </aside>

        <main
          id="contenido-principal"
          className="min-w-0 py-6 pb-28 lg:py-9 lg:pb-12"
        >
          {children}
        </main>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <nav
          aria-label="Navegación móvil"
          className="mx-auto grid max-w-md grid-cols-4 gap-1 rounded-[1.5rem] border border-white/10 bg-[#2b2822] p-1.5 text-[#fffaf3] shadow-[0_15px_40px_rgba(40,36,31,0.26)]"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                data-testid={`nav-mobile-${item.id}`}
                aria-label={item.ariaLabel}
                aria-current={active ? "page" : undefined}
                className={[
                  "motion-press flex min-h-12 min-w-0 flex-col items-center justify-center gap-1 rounded-[1.1rem] px-0.5 py-1 text-[11px] font-semibold",
                  active
                    ? "bg-btn-emerald text-btn-emerald-fg"
                    : "text-white/65 hover:bg-white/10 hover:text-white",
                ].join(" ")}
              >
                <SectionIcon id={item.id} />
                <span className="leading-none">
                  {item.id === "registrar" && isEditingMovement
                    ? "Editar"
                    : item.mobileLabel}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
