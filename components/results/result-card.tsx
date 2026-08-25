import Link from "next/link";
import type { Game, Result } from "@/lib/mock/types";
import { GameIcon } from "@/components/games/game-icon";
import { formatCurrency, formatDate } from "@/lib/format";

export function resultHighlights(result: Result): string[] {
  if (result.combination) return result.combination.map(String);
  if (result.matchResults) return result.matchResults;
  if (result.ticketNumber) return [result.ticketNumber];
  return [];
}

export function ResultCard({ game, result }: { game: Game; result: Result }) {
  const highlights = resultHighlights(result);

  return (
    <Link
      href={`/resultados/${game.slug}/${result.drawNumber}`}
      className="flex flex-col gap-3 rounded-xl border border-border p-4 transition-colors hover:bg-muted/60"
    >
      <div className="flex items-center gap-2">
        <span
          className="flex size-8 items-center justify-center rounded-lg text-white"
          style={{ backgroundImage: `linear-gradient(135deg, ${game.gradientFrom}, ${game.gradientTo})` }}
        >
          <GameIcon name={game.icon} className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium text-foreground">{game.name}</p>
          <p className="text-xs text-muted-foreground">Sorteo {result.drawNumber} · {formatDate(result.celebrationDate)}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {highlights.map((h, i) => (
          <span
            key={i}
            className="flex min-w-7 items-center justify-center rounded-md bg-muted px-1.5 py-0.5 font-mono text-xs font-medium text-foreground"
          >
            {h}
          </span>
        ))}
      </div>

      <p className="text-xs text-muted-foreground">Bolsa: {formatCurrency(result.jackpot)}</p>
    </Link>
  );
}
