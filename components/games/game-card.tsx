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
      className="group relative flex flex-col overflow-hidden rounded-2xl ring-1 ring-foreground/10 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:ring-2 hover:ring-primary/25"
    >
      {/* Cabecera con gradiente del juego */}
      <div
        className="relative flex h-32 flex-col justify-between p-4 text-white overflow-hidden"
        style={{ backgroundImage: `linear-gradient(135deg, ${game.gradientFrom}, ${game.gradientTo})` }}
      >
        {/* Orbe decorativo en esquina */}
        <div
          className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
          style={{ background: "#fff" }}
        />
        {/* Brillo deslizante en hover */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-15deg] bg-white/20 transition-none group-hover:animate-azaria-shine" />

        <div className="relative flex items-center justify-between">
          <span
            className="flex size-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm"
          >
            <GameIcon name={game.icon} className="size-5" />
          </span>
          <Badge variant="outline" className="border-white/30 bg-white/10 text-white text-[11px]">
            {FAMILY_LABELS[game.family]}
          </Badge>
        </div>
        <span className="relative font-heading text-lg font-semibold leading-tight drop-shadow-sm">
          {game.name}
        </span>
      </div>

      {/* Cuerpo de la tarjeta */}
      <div className="flex flex-1 flex-col justify-between gap-3 bg-card p-4">
        <p className="text-sm text-muted-foreground leading-relaxed">{game.tagline}</p>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground font-medium">Desde {formatCurrency(game.basePrice)}</span>
          <span className="flex items-center gap-1 font-semibold text-primary">
            Jugar
            <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
