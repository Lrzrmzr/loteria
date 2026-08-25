import type { Game } from "@/lib/mock/types";
import { GameIcon } from "./game-icon";
import { FAMILY_LABELS } from "@/lib/mock/games";

export function GameBanner({ game }: { game: Game }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl p-6 text-white sm:p-8"
      style={{ backgroundImage: `linear-gradient(135deg, ${game.gradientFrom}, ${game.gradientTo})` }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{ backgroundImage: "radial-gradient(circle at 90% 10%, rgba(255,255,255,0.25), transparent 45%)" }}
      />
      <div className="relative flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white/15">
          <GameIcon name={game.icon} className="size-6" />
        </span>
        <div>
          <p className="text-xs font-medium tracking-wide text-white/70 uppercase">{FAMILY_LABELS[game.family]}</p>
          <h1 className="font-heading text-2xl font-semibold">{game.name}</h1>
        </div>
      </div>
      <p className="relative mt-3 max-w-md text-sm text-white/80">{game.tagline}</p>
    </div>
  );
}
