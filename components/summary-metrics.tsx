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
    <section aria-label="Resumen financiero" className="space-y-3">
      <div className="overflow-hidden rounded-[1.75rem] border border-[#102a43] bg-[#102a43] p-5 text-white shadow-[0_18px_50px_rgba(16,42,67,0.16)] sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-white/65">Saldo disponible</p>
            <p
              data-testid="available-balance"
              className={`mt-2 text-[2.35rem] font-bold leading-none tracking-tight tabular-nums sm:text-5xl ${isNegativeBalance ? "text-[#ffb2c1]" : "text-white"}`}
            >
              {formatCurrency(summary.availableBalanceCents)}
            </p>
            <p className="mt-3 text-[13px] text-white/60">
              Presupuesto ({formatCurrency(summary.budgetLimitCents)}) + ingresos − egresos
            </p>
          </div>

          <span
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#73b9ec] text-[#102033]"
          >
            <Wallet className="size-5" strokeWidth={2.2} />
          </span>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.07] px-3.5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#73b9ec] text-[#102033]"
              >
                <ArrowUpRight className="size-4" strokeWidth={2.4} />
              </span>
              <span className="text-[12px] font-semibold text-white/65">Ingresos</span>
            </div>
            <span
              data-testid="total-income"
              className="mt-2 block text-lg font-bold text-[#bce1fb] tabular-nums"
            >
              {formatCurrency(summary.totalIncomeCents)}
            </span>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.07] px-3.5 py-3.5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#f19a87] text-[#102033]"
              >
                <ArrowDownRight className="size-4" strokeWidth={2.2} />
              </span>
              <span className="text-[12px] font-semibold text-white/65">Egresos</span>
            </div>
            <span
              data-testid="total-expense"
              className="mt-2 block text-lg font-bold text-[#ffc7c7] tabular-nums"
            >
              {formatCurrency(summary.totalExpenseCents)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
