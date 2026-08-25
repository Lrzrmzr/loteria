"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import useSWR from "swr";
import { fakeApi } from "@/lib/mock/api";
import { getGame } from "@/lib/mock/games";
import { GameIcon } from "@/components/games/game-icon";
import { formatCurrency, formatDateTime } from "@/lib/format";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ZODIAC_SIGNS } from "@/lib/mock/games";

export default function ResultDetailPage() {
  const params = useParams<{ juego: string; sorteo: string }>();
  const game = getGame(params.juego);
  const drawNumber = Number(params.sorteo);

  const { data: result, isLoading, error } = useSWR(
    game ? [`result`, game.slug, drawNumber] : null,
    () => fakeApi.getResult(game!.slug, drawNumber),
  );

  if (!game) notFound();

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-4 py-8">
      <div
        className="flex items-center gap-3 rounded-2xl p-6 text-white"
        style={{ backgroundImage: `linear-gradient(135deg, ${game.gradientFrom}, ${game.gradientTo})` }}
      >
        <span className="flex size-12 items-center justify-center rounded-xl bg-white/15">
          <GameIcon name={game.icon} className="size-6" />
        </span>
        <div>
          <p className="text-xs tracking-wide text-white/70 uppercase">Resultado</p>
          <h1 className="font-heading text-2xl font-semibold">{game.name}</h1>
        </div>
      </div>

      {isLoading && <Skeleton className="h-56 w-full rounded-xl" />}
      {error && <p className="text-sm text-destructive">No se encontró este resultado.</p>}

      {result && (
        <div className="flex flex-col gap-5 rounded-xl border border-border p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
            <span>Sorteo {result.drawNumber}</span>
            <span>{formatDateTime(result.celebrationDate)}</span>
          </div>

          {result.combination && (
            <div className="flex flex-wrap gap-2">
              {result.combination.map((n) => (
                <span
                  key={n}
                  className="flex size-10 items-center justify-center rounded-full bg-primary font-mono text-sm font-semibold text-primary-foreground"
                >
                  {n}
                </span>
              ))}
            </div>
          )}

          {result.matchResults && (
            <div className="flex flex-wrap gap-2">
              {result.matchResults.map((letter, i) => (
                <span
                  key={i}
                  className="flex size-9 items-center justify-center rounded-lg bg-primary/10 font-mono text-sm font-semibold text-primary"
                >
                  {letter}
                </span>
              ))}
            </div>
          )}

          {result.ticketNumber && (
            <div className="flex flex-col gap-1">
              <span className="font-mono text-2xl font-semibold tracking-widest text-foreground">
                {result.ticketNumber}
              </span>
              <span className="text-sm text-muted-foreground">Serie {result.ticketSerie}</span>
              {result.zodiacSign && (
                <span className="text-sm text-muted-foreground">Signo: {ZODIAC_SIGNS[result.zodiacSign - 1]}</span>
              )}
            </div>
          )}

          <div className="rounded-lg bg-muted px-4 py-3">
            <p className="text-xs text-muted-foreground">Bolsa acumulada</p>
            <p className="font-heading text-xl font-semibold text-foreground">{formatCurrency(result.jackpot)}</p>
          </div>

          <p className="text-xs text-muted-foreground">
            Estos resultados son generados de forma simulada con fines de demostración.
          </p>

          <Button variant="outline" render={<Link href="/validar-ganador" />} nativeButton={false} className="w-fit">
            Validar un boleto de este sorteo
          </Button>
        </div>
      )}
    </div>
  );
}
