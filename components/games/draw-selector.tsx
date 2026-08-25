"use client";

import type { Draw } from "@/lib/mock/types";
import { formatCurrency, formatShortDate } from "@/lib/format";
import { cn } from "@/lib/utils";

export function DrawSelector({
  draws,
  selected,
  onToggle,
}: {
  draws: Draw[];
  selected: string[];
  onToggle: (id: string) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {draws.map((draw) => {
        const active = selected.includes(draw.id);
        return (
          <button
            key={draw.id}
            type="button"
            onClick={() => onToggle(draw.id)}
            className={cn(
              "flex shrink-0 flex-col items-start gap-0.5 rounded-lg border px-3 py-2 text-left text-xs transition-colors",
              active ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-muted",
            )}
          >
            <span className="font-medium text-foreground">{formatShortDate(draw.celebrationDate)}</span>
            <span>Sorteo {draw.drawNumber}</span>
            <span className="font-medium text-foreground">{formatCurrency(draw.price)}</span>
          </button>
        );
      })}
    </div>
  );
}
