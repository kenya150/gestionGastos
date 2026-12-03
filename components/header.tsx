"use client";

import Image from "next/image";
import type { ReactNode } from "react";

interface HeaderProps {
  actions?: ReactNode;
  wide?: boolean;
}

export function Header({ actions, wide = false }: HeaderProps) {
  return (
    <header className="relative z-40 border-b border-line bg-surface/95 backdrop-blur-md sm:sticky sm:top-0">
      <div
        className={[
          "mx-auto flex min-h-16 flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6",
          wide ? "max-w-7xl lg:px-8" : "max-w-3xl",
        ].join(" ")}
      >
        <div className="flex items-center gap-3">
          <span className="relative block size-10 shrink-0 overflow-hidden rounded-full border border-line-strong bg-panel p-1">
            <Image
              src="/icons/icon-96x96.png"
              alt=""
              fill
              sizes="40px"
              priority
              unoptimized
              className="object-contain"
            />
          </span>
          <div>
            <span className="block text-base font-bold leading-tight text-text sm:text-lg">
              MisGastos
            </span>
            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] text-muted sm:block">
              Gestión personal
            </span>
          </div>
        </div>

        {actions ? (
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">{actions}</div>
        ) : null}
      </div>
    </header>
  );
}
