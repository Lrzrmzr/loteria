"use client";

import { useMemo, useState } from "react";
import useSWR from "swr";
import { fakeApi } from "@/lib/mock/api";
import { getGame } from "@/lib/mock/games";
import { FamilyFilter, type FamilyValue } from "@/components/games/family-filter";
import { ResultCard } from "@/components/results/result-card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ResultadosPage() {
  const [family, setFamily] = useState<FamilyValue>("todos");
  const { data: results, isLoading } = useSWR("recent-results", () => fakeApi.getRecentResultsFeed());

  const filtered = useMemo(() => {
    if (!results) return [];
    return results.filter((r) => {
      const game = getGame(r.gameSlug);
      return game && (family === "todos" || game.family === family);
    });
  }, [results, family]);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold">Resultados</h1>
        <p className="text-sm text-muted-foreground">Consulta el resultado más reciente de cada juego.</p>
      </div>

      <FamilyFilter value={family} onChange={setFamily} />

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32 w-full rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((result) => {
            const game = getGame(result.gameSlug);
            if (!game) return null;
            return <ResultCard key={result.id} game={game} result={result} />;
          })}
        </div>
      )}
    </div>
  );
}
