
"use client";

import type { ReactNode } from "react";
import {
  LayoutDashboard,
  ListOrdered,
  PlusCircle,
  SlidersHorizontal,
  Wallet,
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
    description: "Vista general de tus finanzas",
  },
  {
    id: "registrar",
    label: "Registrar",
    mobileLabel: "Nuevo",
    ariaLabel: "Registrar movimiento",
    description: "Agrega ingresos o gastos",
  },
  {
    id: "movimientos",
    label: "Movimientos",
    mobileLabel: "Lista",
    ariaLabel: "Historial de movimientos",
    description: "Consulta tus registros",
  },
  {
    id: "presupuesto",
    label: "Presupuesto y Datos",
    mobileLabel: "Ajustes",
    ariaLabel: "Presupuesto, alertas y respaldo",
    description: "Configura y administra tus datos",
  },
];

function SectionIcon({ id }: { id: AppSection }) {
  if (id === "resumen") {
    return <LayoutDashboard className="size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />;
  }

  if (id === "registrar") {
    return <PlusCircle className="size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />;
  }

  if (id === "movimientos") {
    return <ListOrdered className="size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />;
  }

  return <SlidersHorizontal className="size-5 shrink-0" strokeWidth={1.8} aria-hidden="true" />;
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

      <div className="mx-auto flex w-full max-w-[94rem] flex-1 flex-col px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col gap-5 border-b border-line py-6 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
              ESPACIO FINANCIERO
            </p>

            <h2 className="mt-1 text-xl font-bold tracking-tight text-text">
              Control de mis finanzas
            </h2>

            <p className="mt-1 text-xs text-muted">
              Administra tu dinero desde un solo lugar.
            </p>
          </div>

          <div className="flex items-center gap-3 border border-line bg-surface px-4 py-3">
            <span className="flex size-9 items-center justify-center bg-panel text-text">
              <Wallet size={19} strokeWidth={1.8} />
            </span>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted">
                Saldo disponible
              </p>

              <p className="text-lg font-bold tracking-tight text-text tabular-nums">
                {formatCurrency(summary.availableBalanceCents)}
              </p>
            </div>
          </div>
        </div>

        <nav
          aria-label="Menú de secciones"
          className="grid grid-cols-2 gap-3 py-5 md:grid-cols-4"
        >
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
                  "motion-press group flex min-h-[5.5rem] items-center gap-3 border p-3 text-left transition-all",
                  active
                    ? "border-line-strong bg-panel shadow-sm"
                    : "border-line bg-surface hover:border-line-strong hover:bg-panel",
                ].join(" ")}
              >
                <span
                  className={[
                    "flex size-11 shrink-0 items-center justify-center",
                    active
                      ? "bg-btn-emerald text-white"
                      : "bg-panel text-muted group-hover:text-text",
                  ].join(" ")}
                >
                  <SectionIcon id={item.id} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-bold text-text">
                    {item.id === "registrar" && isEditingMovement
                      ? "Editando"
                      : item.label}
                  </span>

                  <span className="mt-1 block text-[10px] leading-relaxed text-muted">
                    {item.description}
                  </span>
                </span>

                {item.id === "movimientos" && (
                  <span className="flex size-6 shrink-0 items-center justify-center bg-surface text-[11px] font-bold tabular-nums text-text">
                    {movementCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <main
          id="contenido-principal"
          className="min-w-0 flex-1 py-5 pb-28 lg:py-7 lg:pb-10"
        >
          {children}
        </main>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md lg:hidden">
        <nav
          aria-label="Navegación móvil"
          className="mx-auto grid max-w-md grid-cols-4 gap-1"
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
                  "motion-press flex min-h-[3.5rem] min-w-0 flex-col items-center justify-center gap-1.5 border-t-2 px-1 py-1 text-[10px] font-semibold",
                  active
                    ? "border-btn-emerald bg-emerald-soft text-emerald-ink"
                    : "border-transparent text-muted hover:bg-panel",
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