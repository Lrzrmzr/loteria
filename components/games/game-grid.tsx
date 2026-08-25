import type { Game } from "@/lib/mock/types";
import { GameCard } from "./game-card";

export function GameGrid({ games }: { games: Game[] }) {
  if (games.length === 0) {
    return <p className="py-10 text-center text-sm text-muted-foreground">No hay juegos en esta categoría.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {games.map((game) => (
        <GameCard key={game.slug} game={game} />
      ))}
    </div>
  );
}
