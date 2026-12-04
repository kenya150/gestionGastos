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
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#2b2822] p-5 text-[#fffaf3] shadow-[0_22px_55px_rgba(40,36,31,0.18)] sm:p-8">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-20 -z-10 size-64 rounded-full border-[34px] border-[#bd4f3d]/25"
        />
        <div
          aria-hidden="true"
          className="absolute right-8 top-12 -z-10 size-24 rounded-full bg-[#bd4f3d]/15 blur-2xl"
        />
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-[0.19em] text-white/55">Saldo disponible</p>
            <p
              data-testid="available-balance"
              className={`mt-3 break-all font-serif text-[2.6rem] font-medium leading-none tracking-[-0.06em] tabular-nums sm:text-6xl ${isNegativeBalance ? "text-[#f19b86]" : "text-[#fffaf3]"}`}
            >
              {formatCurrency(summary.availableBalanceCents)}
            </p>
            <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-white/55">
              Presupuesto ({formatCurrency(summary.budgetLimitCents)}) + ingresos − egresos
            </p>
          </div>

          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#bd4f3d] text-[#fffaf3] shadow-lg shadow-black/10"
          >
            <Wallet className="size-5" strokeWidth={1.8} />
          </span>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/15 pt-4">
          <div className="px-1 py-1">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#63816a] text-white"
              >
                <ArrowUpRight className="size-4" strokeWidth={2} />
              </span>
              <span className="text-[12px] font-semibold text-white/65">Ingresos</span>
            </div>
            <span
              data-testid="total-income"
              className="mt-2 block text-lg font-semibold text-[#d3e2d0] tabular-nums"
            >
              {formatCurrency(summary.totalIncomeCents)}
            </span>
          </div>

          <div className="px-1 py-1">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#bd4f3d] text-white"
              >
                <ArrowDownRight className="size-4" strokeWidth={2} />
              </span>
              <span className="text-[12px] font-semibold text-white/65">Egresos</span>
            </div>
            <span
              data-testid="total-expense"
              className="mt-2 block text-lg font-semibold text-[#f0b5a5] tabular-nums"
            >
              {formatCurrency(summary.totalExpenseCents)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
