"use client";

import useSWR from "swr";
import { Trophy } from "lucide-react";
import { fakeApi } from "@/lib/mock/api";
import { getGame } from "@/lib/mock/games";
import { GameIcon } from "@/components/games/game-icon";
import { formatCurrency, formatShortDate } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";
import type { Winner } from "@/lib/mock/types";

function WinnerCard({ winner }: { winner: Winner }) {
  const game = getGame(winner.gameSlug);
  if (!game) return null;
  return (
    <div
      className="flex w-56 shrink-0 flex-col gap-2 rounded-2xl p-4 text-white shadow-lg"
      style={{
        backgroundImage: `linear-gradient(135deg, ${game.gradientFrom}, ${game.gradientTo})`,
        boxShadow: `0 4px 24px ${game.gradientFrom}44`,
      }}
    >
      <div className="flex items-center justify-between">
        <span className="flex size-7 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm">
          <GameIcon name={game.icon} className="size-3.5" />
        </span>
        <span className="text-[11px] text-white/70">{formatShortDate(winner.date)}</span>
      </div>
      <div>
        <p className="text-sm font-semibold leading-tight">{winner.name}</p>
        <p className="text-xs text-white/65 mt-0.5">
          {game.name} · Sorteo {winner.drawNumber}
        </p>
      </div>
      <p className="font-heading text-xl font-bold">{formatCurrency(winner.prize)}</p>
    </div>
  );
}

export function WinnersTicker() {
  const { data: winners, isLoading } = useSWR("winners", () => fakeApi.getWinners());

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Trophy className="size-4 text-brand-warning" />
        <h2 className="font-heading text-base font-semibold">Ganadores recientes</h2>
      </div>

      {isLoading && (
        <div className="flex gap-3 overflow-hidden pb-1">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-28 w-56 shrink-0 rounded-2xl" />
          ))}
        </div>
      )}

      {winners && winners.length > 0 && (
        <div
          className="overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="flex w-max gap-3 pb-1 animate-azaria-marquee marquee-pause">
            {[...winners, ...winners].map((winner, i) => (
              <WinnerCard key={i} winner={winner} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
