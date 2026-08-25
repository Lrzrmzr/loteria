"use client";

import { useState } from "react";
import useSWR from "swr";
import { Shuffle, Eraser } from "lucide-react";
import { fakeApi } from "@/lib/mock/api";
import type { Game, QuinielaConfig } from "@/lib/mock/types";
import {
  calculateTotalPrice,
  countDoblesTriples,
  emptyPicks,
  isValidPicks,
  randomPicks,
  type MatchPick,
  type PicksMap,
} from "@/lib/mock/engine-quiniela";
import { GameBanner } from "@/components/games/game-banner";
import { DrawSelector } from "@/components/games/draw-selector";
import { PurchaseBar } from "@/components/games/purchase-bar";
import { PurchaseDialog } from "@/components/games/purchase-dialog";
import { usePurchase } from "@/components/games/use-purchase";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const LETTERS: ("L" | "E" | "V")[] = ["L", "E", "V"];
const LETTER_LABEL: Record<string, string> = { L: "Local", E: "Empate", V: "Visita" };

function MatchRow({
  num,
  local,
  visitante,
  picks,
  onToggle,
}: {
  num: number;
  local: string;
  visitante: string;
  picks: MatchPick;
  onToggle: (letter: "L" | "E" | "V") => void;
}) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border px-3 py-2">
      <span className="w-5 shrink-0 text-xs font-medium text-muted-foreground">{num}</span>
      <span className="flex-1 truncate text-sm text-foreground">
        {local} <span className="text-muted-foreground">vs</span> {visitante}
      </span>
      <div className="flex shrink-0 gap-1">
        {LETTERS.map((letter) => (
          <button
            key={letter}
            type="button"
            title={LETTER_LABEL[letter]}
            onClick={() => onToggle(letter)}
            className={cn(
              "flex size-7 items-center justify-center rounded-md border text-xs font-semibold",
              picks.includes(letter)
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:bg-muted",
            )}
          >
            {letter}
          </button>
        ))}
      </div>
    </div>
  );
}

export function QuinielaPlayground({ game }: { game: Game }) {
  const config = game.config as QuinielaConfig;
  const { data: draws, isLoading } = useSWR(`draws:${game.slug}`, () => fakeApi.getUpcomingDraws(game.slug));

  const [drawId, setDrawId] = useState<string | null>(null);
  const [picks, setPicks] = useState<PicksMap>(() => emptyPicks(config.matchCount));
  const [revanchaEnabled, setRevanchaEnabled] = useState(false);
  const [revanchaPicks, setRevanchaPicks] = useState<PicksMap>(() => emptyPicks(config.matchCount));
  const [dialogOpen, setDialogOpen] = useState(false);

  const { purchase, user, saldo, goToLogin } = usePurchase(game);

  const effectiveDrawId = drawId ?? draws?.[0]?.id ?? null;
  const draw = draws?.find((d) => d.id === effectiveDrawId);
  const matches = draw?.matches ?? [];

  const total = calculateTotalPrice(picks, config, game.basePrice, revanchaEnabled ? revanchaPicks : undefined);
  const { dobles, triples } = countDoblesTriples(picks);
  const valid = isValidPicks(picks, config) && (!revanchaEnabled || isValidPicks(revanchaPicks, config));

  function togglePick(map: PicksMap, setMap: (m: PicksMap) => void, num: number, letter: "L" | "E" | "V") {
    const current = map[num] ?? [];
    const next = current.includes(letter) ? current.filter((l) => l !== letter) : [...current, letter];
    setMap({ ...map, [num]: next });
  }

  async function handleConfirm() {
    if (!draw) return;
    await purchase([
      {
        draw,
        selection: { kind: "quiniela", picks, revancha: revanchaEnabled, revanchaPicks: revanchaEnabled ? revanchaPicks : undefined },
        price: total,
      },
    ]);
  }

  function onPlayClick() {
    if (!user) {
      goToLogin();
      return;
    }
    setDialogOpen(true);
  }

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
      <GameBanner game={game} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex flex-col gap-5">
          <section className="flex flex-col gap-2">
            <h2 className="text-sm font-medium text-foreground">Elige la jornada</h2>
            {isLoading ? (
              <div className="flex gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-24 shrink-0" />
                ))}
              </div>
            ) : (
              <DrawSelector draws={draws ?? []} selected={effectiveDrawId ? [effectiveDrawId] : []} onToggle={setDrawId} />
            )}
          </section>

          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium text-foreground">Tus pronósticos</h2>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setPicks(randomPicks(config.matchCount))}>
                  <Shuffle /> Automático
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setPicks(emptyPicks(config.matchCount))}>
                  <Eraser /> Limpiar
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              {matches.map((m) => (
                <MatchRow
                  key={m.num}
                  num={m.num}
                  local={m.local}
                  visitante={m.visitante}
                  picks={picks[m.num] ?? []}
                  onToggle={(letter) => togglePick(picks, setPicks, m.num, letter)}
                />
              ))}
            </div>

            {config.hasRevancha && (
              <div className="mt-2 flex flex-col gap-3 rounded-lg border border-border p-3">
                <div className="flex items-center gap-2">
                  <Switch id="revancha" checked={revanchaEnabled} onCheckedChange={setRevanchaEnabled} />
                  <Label htmlFor="revancha">Agregar Revancha (mismos partidos, pronóstico aparte)</Label>
                </div>
                {revanchaEnabled && (
                  <div className="flex flex-col gap-1.5">
                    {matches.map((m) => (
                      <MatchRow
                        key={`r-${m.num}`}
                        num={m.num}
                        local={m.local}
                        visitante={m.visitante}
                        picks={revanchaPicks[m.num] ?? []}
                        onToggle={(letter) => togglePick(revanchaPicks, setRevanchaPicks, m.num, letter)}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        <aside className="flex flex-col gap-3">
          <div className="rounded-xl border border-border p-4">
            <h3 className="mb-3 text-sm font-medium text-foreground">Resumen</h3>
            <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Dobles</span>
                <span>
                  {dobles} / {config.maxDobles}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Triples</span>
                <span>
                  {triples} / {config.maxTriples}
                </span>
              </div>
              {!isValidPicks(picks, config) && (
                <p className="text-xs text-destructive">Completa un pronóstico para todos los partidos.</p>
              )}
            </div>
          </div>
        </aside>
      </div>

      <PurchaseBar
        total={total}
        disabled={!valid || !draw}
        ctaLabel={user ? "Jugar" : "Inicia sesión para jugar"}
        onPlay={onPlayClick}
      />

      <PurchaseDialog open={dialogOpen} onOpenChange={setDialogOpen} total={total} saldo={saldo} onConfirm={handleConfirm}>
        <p>{Object.keys(picks).length} partidos pronosticados</p>
        {revanchaEnabled && <p>+ Revancha</p>}
      </PurchaseDialog>
    </div>
  );
}
