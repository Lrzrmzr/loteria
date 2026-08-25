"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import type { Ticket } from "@/lib/mock/types";
import { getGame } from "@/lib/mock/games";
import { downloadReceipt } from "@/lib/mock/receipt";
import { GameIcon } from "@/components/games/game-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<Ticket["status"], string> = {
  pendiente: "Pendiente",
  ganador: "Ganador",
  perdedor: "No ganador",
};

const STATUS_CLASS: Record<Ticket["status"], string> = {
  pendiente: "border-border text-muted-foreground",
  ganador: "border-transparent bg-brand-success/15 text-brand-success",
  perdedor: "border-transparent bg-muted text-muted-foreground",
};

function selectionSummary(ticket: Ticket): string {
  const s = ticket.selection;
  if (s.kind === "pick") return s.boletas.map((b) => `${b.label}: ${b.numbers.join(", ")}`).join(" · ");
  if (s.kind === "quiniela") return `${Object.keys(s.picks).length} partidos${s.revancha ? " + Revancha" : ""}`;
  return s.items.map((i) => `Billete ${i.ticketNumber}`).join(" · ");
}

export function TicketCard({ ticket }: { ticket: Ticket }) {
  const game = getGame(ticket.gameSlug);
  const [downloading, setDownloading] = useState(false);
  if (!game) return null;

  async function handleDownload() {
    setDownloading(true);
    try {
      await downloadReceipt(ticket, game!);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className="flex size-8 items-center justify-center rounded-lg text-white"
            style={{ backgroundImage: `linear-gradient(135deg, ${game.gradientFrom}, ${game.gradientTo})` }}
          >
            <GameIcon name={game.icon} className="size-4" />
          </span>
          <div>
            <p className="text-sm font-medium text-foreground">{game.name}</p>
            <p className="text-xs text-muted-foreground">Sorteo {ticket.drawNumber}</p>
          </div>
        </div>
        <Badge className={cn(STATUS_CLASS[ticket.status])}>{STATUS_LABEL[ticket.status]}</Badge>
      </div>

      <p className="text-sm text-foreground/90">{selectionSummary(ticket)}</p>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Sorteo: {formatDateTime(ticket.celebrationDate)}</span>
        <span>Pagado: {formatCurrency(ticket.price)}</span>
      </div>

      {ticket.status === "ganador" && ticket.prize ? (
        <p className="font-heading text-lg font-semibold text-brand-success">Ganaste {formatCurrency(ticket.prize)}</p>
      ) : null}

      <div className="flex items-center justify-between border-t border-border pt-3">
        <span className="font-mono text-xs text-muted-foreground">{ticket.code}</span>
        <Button variant="outline" size="sm" onClick={handleDownload} disabled={downloading}>
          {downloading ? <Loader2 className="animate-spin" /> : <Download />}
          Comprobante
        </Button>
      </div>
    </div>
  );
}
