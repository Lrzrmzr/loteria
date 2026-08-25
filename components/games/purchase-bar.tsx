"use client";

import { formatCurrency } from "@/lib/format";
import { Button } from "@/components/ui/button";

export function PurchaseBar({
  total,
  label = "Total",
  disabled,
  ctaLabel = "Jugar",
  onPlay,
}: {
  total: number;
  label?: string;
  disabled?: boolean;
  ctaLabel?: string;
  onPlay: () => void;
}) {
  return (
    <div className="sticky bottom-16 z-30 mt-6 flex items-center justify-between gap-3 rounded-xl border border-border bg-card/95 p-3 shadow-lg backdrop-blur-sm sm:bottom-4">
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-heading text-lg font-semibold">{formatCurrency(total)}</p>
      </div>
      <Button size="lg" onClick={onPlay} disabled={disabled}>
        {ctaLabel}
      </Button>
    </div>
  );
}
