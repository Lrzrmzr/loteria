"use client";

import Link from "next/link";
import useSWR from "swr";
import { fakeApi } from "@/lib/mock/api";
import { getGame } from "@/lib/mock/games";
import { GameIcon } from "@/components/games/game-icon";
import { formatShortDate } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function resultLabel(result: { combination?: number[]; matchResults?: string[]; ticketNumber?: string }) {
  if (result.combination) return result.combination.join(" - ");
  if (result.matchResults) return result.matchResults.join(" ");
  if (result.ticketNumber) return `Billete ${result.ticketNumber}`;
  return "";
}

export function ResultsFeed() {
  const { data: results, isLoading } = useSWR("recent-results", () => fakeApi.getRecentResultsFeed());

  return (
    <Card>
      <CardHeader>
        <CardTitle>Últimos resultados</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-1">
        {isLoading && Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}

        {results?.slice(0, 6).map((result) => {
          const game = getGame(result.gameSlug);
          if (!game) return null;
          return (
            <Link
              key={result.id}
              href={`/resultados/${game.slug}/${result.drawNumber}`}
              className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-muted"
            >
              <span
                className="flex size-8 shrink-0 items-center justify-center rounded-lg text-white"
                style={{ backgroundImage: `linear-gradient(135deg, ${game.gradientFrom}, ${game.gradientTo})` }}
              >
                <GameIcon name={game.icon} className="size-4" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-medium text-foreground">{game.name}</span>
                <span className="truncate text-xs text-muted-foreground">{resultLabel(result)}</span>
              </span>
              <span className="shrink-0 text-xs text-muted-foreground">{formatShortDate(result.celebrationDate)}</span>
            </Link>
          );
        })}

        <Link href="/resultados" className="mt-1 text-center text-sm font-medium text-primary hover:underline">
          Ver todos los resultados
        </Link>
      </CardContent>
    </Card>
  );
}
