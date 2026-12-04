"use client";

import { ListPlus, Wallet } from "lucide-react";
import { MovementItem } from "@/components/movement-item";
import type { Movement } from "@/lib/types";

interface MovementListProps {
  movements: readonly Movement[];
  totalCount: number;
  editingId: string | null;
  recentMovementId: string | null;
  onEdit: (movement: Movement) => void;
  onDelete: (id: string) => void;
  onResetFilters: () => void;
  onLoadSample: () => void;
}

export function MovementList({
  movements,
  totalCount,
  editingId,
  recentMovementId,
  onEdit,
  onDelete,
  onResetFilters,
  onLoadSample,
}: MovementListProps) {
  if (totalCount === 0) {
    return (
      <div className="rounded-[1.8rem] border border-dashed border-line-strong bg-surface px-6 py-12 text-center shadow-[0_10px_30px_rgba(40,36,31,0.035)]">
        <h3 className="inline-flex items-center justify-center gap-2 text-base font-bold text-text">
          <Wallet className="size-5 shrink-0 text-emerald-ink" strokeWidth={2} aria-hidden="true" />
          <span>Aún no tienes movimientos registrados</span>
        </h3>
        <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">
          Registra tu primer ingreso o gasto diario arriba; se guarda al instante en tu
          dispositivo incluso en modo avión.
        </p>
        <button
          type="button"
          onClick={onLoadSample}
          data-testid="load-sample-button"
          className="motion-press mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line-strong bg-canvas px-5 py-2 text-[13px] font-bold text-text hover:bg-panel"
        >
          <ListPlus className="size-4 shrink-0 text-emerald-ink" strokeWidth={2} aria-hidden="true" />
          <span>Cargar datos de ejemplo</span>
        </button>
      </div>
    );
  }

  if (movements.length === 0) {
    return (
      <div className="rounded-[1.8rem] border border-line bg-surface px-6 py-10 text-center shadow-sm">
        <p className="text-sm font-semibold text-text">
          Ningún movimiento coincide con tu filtro actual.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="motion-press mt-3 inline-flex min-h-11 items-center rounded-full border border-line-strong bg-canvas px-5 py-2 text-[13px] font-bold text-text hover:bg-panel"
        >
          Mostrar todos
        </button>
      </div>
    );
  }

  return (
    <ul className="space-y-2.5">
      {movements.map((movement) => (
        <MovementItem
          key={movement.id}
          movement={movement}
          isEditing={editingId === movement.id}
          isRecent={recentMovementId === movement.id}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
