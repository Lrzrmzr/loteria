"use client";

import { useMemo, useState } from "react";
import { GAME_CATALOG } from "@/lib/mock/games";
import { useAuthStore } from "@/stores/auth-store";
import { FamilyFilter, type FamilyValue } from "@/components/games/family-filter";
import { GameGrid } from "@/components/games/game-grid";
import { GameCard } from "@/components/games/game-card";

export function DashboardContent() {
  const [family, setFamily] = useState<FamilyValue>("todos");
  const user = useAuthStore((s) => s.user);

  const games = useMemo(
    () => (family === "todos" ? GAME_CATALOG : GAME_CATALOG.filter((g) => g.family === family)),
    [family],
  );
  const favorites = useMemo(() => GAME_CATALOG.filter((g) => g.favorite), []);

  return (
    <div className="flex flex-col gap-8">
      {user && favorites.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2 className="font-heading text-base font-semibold">Tus favoritos</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {favorites.map((game) => (
              <GameCard key={game.slug} game={game} />
            ))}
          </div>
        </section>
      )}

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-base font-semibold">Todos los juegos</h2>
          <FamilyFilter value={family} onChange={setFamily} />
        </div>
        <GameGrid games={games} />
      </section>
    </div>
  );
}
