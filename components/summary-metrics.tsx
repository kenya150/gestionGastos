
"use client";

import { ArrowDownRight, ArrowUpRight, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/format";
import type { FinanceSummary } from "@/lib/types";

interface SummaryMetricsProps {
  summary: FinanceSummary;
}

export function SummaryMetrics({ summary }: SummaryMetricsProps) {
  const isNegativeBalance = summary.availableBalanceCents < 0;

  return (
    <section aria-label="Resumen financiero" className="space-y-4">

      {/* Tarjeta principal */}
      <div className="relative overflow-hidden rounded-[1.75rem] border border-[#e9dfd2] bg-[#fffaf3] p-6 shadow-[0_12px_35px_rgba(40,36,31,0.07)] sm:p-8">

        {/* Decoración */}
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-16 size-52 rounded-full bg-[#bd4f3d]/[0.06]"
        />

        <div className="relative flex items-start justify-between gap-4">

          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#918579]">
              Saldo disponible
            </p>

            <p
              data-testid="available-balance"
              className={`mt-4 break-all font-serif text-4xl font-semibold tracking-tight sm:text-6xl ${
                isNegativeBalance
                  ? "text-[#bd4f3d]"
                  : "text-[#2b2822]"
              }`}
            >
              {formatCurrency(summary.availableBalanceCents)}
            </p>

            <p className="mt-3 text-sm text-[#92877b]">
              Presupuesto ({formatCurrency(summary.budgetLimitCents)})
              + ingresos − egresos
            </p>
          </div>

          <span
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#bd4f3d] text-white shadow-md shadow-[#bd4f3d]/20"
          >
            <Wallet className="size-6" strokeWidth={1.8} />
          </span>

        </div>

        {/* Separador */}
        <div className="my-7 border-t border-[#e9dfd2]" />

        {/* Ingresos y egresos */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {/* Ingresos */}
          <div className="rounded-2xl border border-[#dce8dc] bg-[#f0f5ee] p-4 sm:p-5">

            <div className="flex items-center gap-3">

              <span className="flex size-10 items-center justify-center rounded-xl bg-[#63816a] text-white">
                <ArrowUpRight className="size-5" />
              </span>

              <span className="text-sm font-semibold text-[#63816a]">
                Ingresos
              </span>

            </div>

            <p
              data-testid="total-income"
              className="mt-4 text-2xl font-bold text-[#405e46] tabular-nums"
            >
              {formatCurrency(summary.totalIncomeCents)}
            </p>

            <p className="mt-1 text-xs text-[#829483]">
              Total de dinero recibido
            </p>

          </div>

          {/* Egresos */}
          <div className="rounded-2xl border border-[#f0dcd5] bg-[#fcf0eb] p-4 sm:p-5">

            <div className="flex items-center gap-3">

              <span className="flex size-10 items-center justify-center rounded-xl bg-[#bd4f3d] text-white">
                <ArrowDownRight className="size-5" />
              </span>

              <span className="text-sm font-semibold text-[#bd4f3d]">
                Egresos
              </span>

            </div>

            <p
              data-testid="total-expense"
              className="mt-4 text-2xl font-bold text-[#a84938] tabular-nums"
            >
              {formatCurrency(summary.totalExpenseCents)}
            </p>

            <p className="mt-1 text-xs text-[#b78b80]">
              Total de dinero gastado
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}