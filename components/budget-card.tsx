
"use client";

import { useState } from "react";
import { AlertTriangle, Check, Pencil, X, Wallet, CircleCheck } from "lucide-react";
import {
  centsToInputValue,
  formatCurrency,
  formatPercentage,
  parseAmountToCents,
} from "@/lib/format";
import type { FinanceSummary } from "@/lib/types";

interface BudgetCardProps {
  summary: FinanceSummary;
  onUpdateBudget: (limitCents: number) => void;
  showQuickPresets?: boolean;
}

const BUDGET_PRESETS = [
  { label: "$1,000", cents: 100_000 },
  { label: "$2,000", cents: 200_000 },
  { label: "$3,500", cents: 350_000 },
  { label: "$5,000", cents: 500_000 },
] as const;

export function BudgetCard({
  summary,
  onUpdateBudget,
  showQuickPresets = false,
}: BudgetCardProps) {
  const [editing, setEditing] = useState(false);
  const [rawLimit, setRawLimit] = useState("");
  const [error, setError] = useState<string | null>(null);

  const openEditor = () => {
    setRawLimit(centsToInputValue(summary.budgetLimitCents));
    setError(null);
    setEditing(true);
  };

  const cancelEditor = () => {
    setEditing(false);
    setError(null);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = parseAmountToCents(rawLimit);

    if (!parsed) {
      setError("Ingresa un monto válido mayor a $0.00 (máximo 2 decimales).");
      return;
    }

    onUpdateBudget(parsed);
    setEditing(false);
    setError(null);
  };

  const barClass =
    summary.alertLevel === "exceeded"
      ? "bg-danger"
      : summary.alertLevel === "warning"
        ? "bg-amber"
        : "bg-emerald";

  const statusBadgeClass =
    summary.alertLevel === "exceeded"
      ? "bg-danger-soft text-danger-ink"
      : summary.alertLevel === "warning"
        ? "bg-amber-soft text-amber-ink"
        : "bg-emerald-soft text-emerald-ink";

  const statusLabel =
    summary.alertLevel === "exceeded"
      ? "Límite superado"
      : summary.alertLevel === "warning"
        ? "Cerca del límite (≥ 80%)"
        : "Dentro del presupuesto";

  return (
    <section
      aria-label="Presupuesto límite"
      className="overflow-hidden border border-line bg-surface shadow-sm"
    >
      <div className="flex flex-col gap-4 border-b border-line p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center bg-emerald-soft text-emerald-ink">
            <Wallet size={21} strokeWidth={1.8} />
          </div>

          <div>
            <h2 className="text-base font-bold text-text">
              Presupuesto mensual
            </h2>
            <p className="mt-1 text-xs text-muted">
              Control de tus gastos y límite disponible
            </p>
          </div>
        </div>

        {!editing ? (
          <button
            type="button"
            onClick={openEditor}
            className="motion-press inline-flex min-h-10 items-center justify-center gap-2 border border-line-strong bg-canvas px-4 py-2 text-xs font-bold text-text transition-colors hover:bg-panel"
          >
            <Pencil size={14} strokeWidth={2} aria-hidden="true" />
            Editar presupuesto
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="p-5 sm:p-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            Límite configurado
          </p>

          <p className="mt-2 text-2xl font-bold tracking-tight text-text tabular-nums">
            {formatCurrency(summary.budgetLimitCents)}
          </p>

          <p className="mt-1 text-xs text-muted">
            Presupuesto mensual establecido
          </p>
        </div>

        <div className="bg-panel/50 p-5 sm:p-6">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
            Dinero restante
          </p>

          <p className="mt-2 text-2xl font-bold tracking-tight text-text tabular-nums">
            {formatCurrency(Math.abs(summary.budgetRemainingCents))}
          </p>

          <p className="mt-1 text-xs text-muted">
            {summary.budgetRemainingCents >= 0
              ? "Disponible para gastar"
              : "Monto que excede tu presupuesto"}
          </p>
        </div>
      </div>

      {editing ? (
        <form
          onSubmit={handleSubmit}
          className="motion-panel-in border-b border-line bg-emerald-soft/40 p-5 sm:p-6"
          noValidate
        >
          <label
            htmlFor="budget-limit-input"
            className="mb-2 block text-sm font-bold text-text"
          >
            Nuevo presupuesto límite (MXN)
          </label>

          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="budget-limit-input"
              type="text"
              inputMode="decimal"
              value={rawLimit}
              onChange={(e) => {
                setRawLimit(e.target.value);
                if (error) setError(null);
              }}
              placeholder="2000.00"
              autoFocus
              aria-invalid={error ? "true" : undefined}
              aria-describedby={error ? "budget-limit-error" : undefined}
              className="min-h-11 min-w-0 flex-1 border border-line-strong bg-surface px-3.5 py-2 text-base font-medium text-text tabular-nums placeholder:text-muted"
            />

            <div className="flex gap-2">
              <button
                type="submit"
                className="motion-press inline-flex min-h-11 flex-1 items-center justify-center gap-2 bg-btn-emerald px-5 py-2 text-sm font-bold text-btn-emerald-fg hover:bg-btn-emerald-hover sm:flex-none"
              >
                <Check size={16} />
                Guardar
              </button>

              <button
                type="button"
                onClick={cancelEditor}
                className="motion-press inline-flex min-h-11 items-center justify-center gap-2 border border-line-strong bg-surface px-4 py-2 text-sm font-semibold text-text hover:bg-panel"
              >
                <X size={16} />
                Cancelar
              </button>
            </div>
          </div>

          {error ? (
            <p
              id="budget-limit-error"
              className="mt-2 text-sm font-medium text-danger"
            >
              {error}
            </p>
          ) : null}
        </form>
      ) : null}

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted">
              Consumo del presupuesto
            </p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-text tabular-nums">
              {formatPercentage(summary.consumedPercentage)}
            </p>
          </div>

          <span
            className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-bold ${statusBadgeClass}`}
          >
            {summary.alertLevel === "normal" ? (
              <CircleCheck size={15} />
            ) : (
              <AlertTriangle size={15} />
            )}
            {statusLabel}
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Porcentaje de presupuesto consumido"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(summary.progressWidthPercent)}
          className="relative mt-5 h-2.5 w-full overflow-hidden bg-panel"
        >
          <div
            className={`motion-bar h-full w-full ${barClass}`}
            style={{
              transform: `scaleX(${summary.progressWidthPercent / 100})`,
            }}
          />

          <span
            aria-hidden="true"
            title="Umbral de alerta: 80%"
            className="absolute inset-y-0 left-[80%] w-0.5 bg-text/40"
          />
        </div>

        <div className="mt-2 flex justify-between text-[11px] font-medium text-muted tabular-nums">
          <span>0%</span>
          <span>Alerta 80%</span>
          <span>100%</span>
        </div>
      </div>

      {showQuickPresets ? (
        <div className="border-t border-line bg-panel/40 p-5 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-wider text-muted">
            Atajos de límite mensual
          </p>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {BUDGET_PRESETS.map((preset) => {
              const isCurrent = summary.budgetLimitCents === preset.cents;

              return (
                <button
                  key={preset.cents}
                  type="button"
                  onClick={() => onUpdateBudget(preset.cents)}
                  aria-pressed={isCurrent}
                  className={[
                    "motion-press flex min-h-11 items-center justify-center border px-3 py-2 text-sm font-bold tabular-nums transition-colors",
                    isCurrent
                      ? "border-emerald bg-emerald-soft text-emerald-ink"
                      : "border-line-strong bg-surface text-text hover:bg-emerald-soft",
                  ].join(" ")}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </section>
  );
}