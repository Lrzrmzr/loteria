"use client";

import { useMemo, useState } from "react";
import { GAME_CATALOG } from "@/lib/mock/games";
import { FamilyFilter, type FamilyValue } from "@/components/games/family-filter";
import { GameGrid } from "@/components/games/game-grid";

export default function GamesCatalogPage() {
  const [family, setFamily] = useState<FamilyValue>("todos");
  const games = useMemo(
    () => (family === "todos" ? GAME_CATALOG : GAME_CATALOG.filter((g) => g.family === family)),
    [family],
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold">Todos los juegos</h1>
        <p className="text-sm text-muted-foreground">
          Elige un juego para armar tu boleto. Los pagos se hacen con tu monedero Azaria.
        </p>
      </div>
      <FamilyFilter value={family} onChange={setFamily} />
      <GameGrid games={games} />
    </div>
  );
}
