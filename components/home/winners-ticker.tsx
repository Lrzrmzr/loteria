"use client";

import useSWR from "swr";
import { Trophy } from "lucide-react";
import { fakeApi } from "@/lib/mock/api";
import { getGame } from "@/lib/mock/games";
import { GameIcon } from "@/components/games/game-icon";
import { formatCurrency, formatShortDate } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";

export function WinnersTicker() {
  const { data: winners, isLoading } = useSWR("winners", () => fakeApi.getWinners());

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Trophy className="size-4 text-brand-warning" />
        <h2 className="font-heading text-base font-semibold">Ganadores recientes</h2>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2">
        {isLoading &&
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 w-56 shrink-0 rounded-xl" />)}

        {winners?.map((winner) => {
          const game = getGame(winner.gameSlug);
          if (!game) return null;
          return (
            <div
              key={winner.id}
              className="flex w-56 shrink-0 flex-col gap-2 rounded-xl p-3 text-white"
              style={{ backgroundImage: `linear-gradient(135deg, ${game.gradientFrom}, ${game.gradientTo})` }}
            >
              <div className="flex items-center justify-between">
                <GameIcon name={game.icon} className="size-4" />
                <span className="text-[11px] text-white/70">{formatShortDate(winner.date)}</span>
              </div>
              <div>
                <p className="text-sm font-medium">{winner.name}</p>
                <p className="text-xs text-white/70">
                  {game.name} · Sorteo {winner.drawNumber}
                </p>
              </div>
              <p className="font-heading text-lg font-semibold">{formatCurrency(winner.prize)}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
