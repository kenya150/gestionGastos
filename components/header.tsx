"use client";

import type { ReactNode } from "react";
import { Wallet } from "lucide-react";

interface HeaderProps {
  actions?: ReactNode;
  wide?: boolean;
}

export function Header({ actions, wide = false }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-surface/90 backdrop-blur-xl">
      <div
        className={[
          "mx-auto flex min-h-[4.75rem] flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6",
          wide ? "max-w-7xl lg:px-8" : "max-w-3xl",
        ].join(" ")}
      >
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-text text-surface shadow-sm">
            <Wallet className="size-5" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div>
            <span className="block text-base font-extrabold leading-tight tracking-tight text-text sm:text-lg">
              MisGastos
            </span>
            <span className="hidden text-[10px] font-bold uppercase tracking-[0.19em] text-muted sm:block">
              Tu dinero, en orden
            </span>
          </div>
        </div>

        {actions ? (
          <div className="flex flex-wrap items-center justify-end gap-1.5 sm:gap-2">{actions}</div>
        ) : null}
      </div>
    </header>
  );
}
