import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Game } from "@/lib/mock/types";
import { GameIcon } from "./game-icon";
import { FAMILY_LABELS } from "@/lib/mock/games";
import { formatCurrency } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

export function GameCard({ game }: { game: Game }) {
  return (
    <Link
      href={`/juegos/${game.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl ring-1 ring-foreground/10 transition-transform hover:-translate-y-0.5"
    >
      <div
        className="flex h-28 flex-col justify-between p-4 text-white"
        style={{ backgroundImage: `linear-gradient(135deg, ${game.gradientFrom}, ${game.gradientTo})` }}
      >
        <div className="flex items-center justify-between">
          <GameIcon name={game.icon} className="size-6" />
          <Badge variant="outline" className="border-white/30 text-white">
            {FAMILY_LABELS[game.family]}
          </Badge>
        </div>
        <span className="font-heading text-lg font-semibold leading-tight">{game.name}</span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3 bg-card p-4">
        <p className="text-sm text-muted-foreground">{game.tagline}</p>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Desde {formatCurrency(game.basePrice)}</span>
          <span className="flex items-center gap-1 font-medium text-primary">
            Jugar
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
