"use client";

import { useState } from "react";
import useSWR from "swr";
import { Shuffle, Eraser } from "lucide-react";
import { fakeApi } from "@/lib/mock/api";
import type { Game, PickConfig } from "@/lib/mock/types";
import { calculateBoletaPrice, emptyBoleta, randomNumbers, type PickBoleta } from "@/lib/mock/engine-pick";
import { GameBanner } from "@/components/games/game-banner";
import { DrawSelector } from "@/components/games/draw-selector";
import { PurchaseBar } from "@/components/games/purchase-bar";
import { PurchaseDialog } from "@/components/games/purchase-dialog";
import { usePurchase } from "@/components/games/use-purchase";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export function PickPlayground({ game }: { game: Game }) {
  const config = game.config as PickConfig;
  const { data: draws, isLoading } = useSWR(`draws:${game.slug}`, () => fakeApi.getUpcomingDraws(game.slug));

  const [modo, setModo] = useState(config.pickOptions?.[0] ?? config.picks);
  const [boletas, setBoletas] = useState<PickBoleta[]>(() =>
    Array.from({ length: config.maxBoletas }, (_, i) => emptyBoleta(LETTERS[i])),
  );
  const [activeTab, setActiveTab] = useState(0);
  const [selectedDrawIds, setSelectedDrawIds] = useState<string[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);

  const { purchase, user, saldo, goToLogin } = usePurchase(game);

  const defaultDrawId = draws?.[0]?.id;
  const effectiveSelectedDrawIds = selectedDrawIds.length > 0 ? selectedDrawIds : defaultDrawId ? [defaultDrawId] : [];

  const activeBoleta = boletas[activeTab];
  const activeBoletas = boletas.filter((b) => b.numbers.length >= config.picks);
  const perDrawTotal = activeBoletas.reduce((sum, b) => sum + calculateBoletaPrice(b, config, game.basePrice), 0);
  const grandTotal = perDrawTotal * Math.max(effectiveSelectedDrawIds.length, 1);

  function updateActiveBoleta(patch: Partial<PickBoleta>) {
    setBoletas((prev) => prev.map((b, i) => (i === activeTab ? { ...b, ...patch } : b)));
  }

  function toggleNumber(n: number) {
    const current = activeBoleta.numbers;
    if (current.includes(n)) {
      updateActiveBoleta({ numbers: current.filter((x) => x !== n) });
    } else if (current.length < modo) {
      updateActiveBoleta({ numbers: [...current, n].sort((a, b) => a - b) });
    }
  }

  function toggleAddOn(key: string) {
    const addOnsConfig = config.addOns ?? [];
    const addOn = addOnsConfig.find((a) => a.key === key);
    const current = activeBoleta.addOns;
    if (current.includes(key)) {
      const dependents = addOnsConfig.filter((a) => a.requires === key).map((a) => a.key);
      updateActiveBoleta({ addOns: current.filter((k) => k !== key && !dependents.includes(k)) });
    } else if (!addOn?.requires || current.includes(addOn.requires)) {
      updateActiveBoleta({ addOns: [...current, key] });
    }
  }

  function toggleDraw(id: string) {
    setSelectedDrawIds((prev) => {
      const base = prev.length > 0 ? prev : defaultDrawId ? [defaultDrawId] : [];
      return base.includes(id) ? base.filter((x) => x !== id) : [...base, id];
    });
  }

  async function handleConfirm() {
    if (!draws) return;
    const selectedDraws = draws.filter((d) => effectiveSelectedDrawIds.includes(d.id));
    await purchase(
      selectedDraws.map((draw) => ({
        draw,
        selection: { kind: "pick" as const, boletas: activeBoletas },
        price: perDrawTotal,
      })),
    );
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
            <h2 className="text-sm font-medium text-foreground">Elige uno o más sorteos</h2>
            {isLoading ? (
              <div className="flex gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-16 w-24 shrink-0" />
                ))}
              </div>
            ) : (
              <DrawSelector draws={draws ?? []} selected={effectiveSelectedDrawIds} onToggle={toggleDraw} />
            )}
          </section>

          {config.pickOptions && config.pickOptions.length > 1 && (
            <section className="flex flex-col gap-2">
              <h2 className="text-sm font-medium text-foreground">Modo (números por boleta)</h2>
              <div className="flex gap-2">
                {config.pickOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setModo(opt)}
                    className={cn(
                      "flex size-9 items-center justify-center rounded-lg border text-sm font-medium",
                      modo === opt ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted",
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex gap-1.5">
                {boletas.map((b, i) => (
                  <button
                    key={b.label}
                    type="button"
                    onClick={() => setActiveTab(i)}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-lg border text-sm font-medium",
                      i === activeTab
                        ? "border-primary bg-primary text-primary-foreground"
                        : b.numbers.length >= config.picks
                          ? "border-brand-success/40 bg-brand-success/10 text-brand-success"
                          : "border-border text-muted-foreground hover:bg-muted",
                    )}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => updateActiveBoleta({ numbers: randomNumbers(modo, config.gridSize) })}>
                  <Shuffle /> Automático
                </Button>
                <Button variant="ghost" size="sm" onClick={() => updateActiveBoleta({ numbers: [] })}>
                  <Eraser /> Limpiar
                </Button>
              </div>
            </div>

            <p className="text-xs text-muted-foreground">
              Boleta {activeBoleta.label}: {activeBoleta.numbers.length} / {modo} números elegidos
            </p>

            <div
              className="grid gap-1.5"
              style={{ gridTemplateColumns: `repeat(${config.gridSize > 40 ? 8 : 7}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: config.gridSize }, (_, i) => i + 1).map((n) => {
                const picked = activeBoleta.numbers.includes(n);
                return (
                  <button
                    key={n}
                    type="button"
                    onClick={() => toggleNumber(n)}
                    className={cn(
                      "flex aspect-square items-center justify-center rounded-lg border text-sm font-medium tabular-nums transition-colors",
                      picked
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border text-foreground hover:bg-muted",
                    )}
                  >
                    {n}
                  </button>
                );
              })}
            </div>

            {config.addOns && config.addOns.length > 0 && (
              <div className="mt-2 flex flex-col gap-2 rounded-lg border border-border p-3">
                {config.addOns.map((addOn) => (
                  <div key={addOn.key} className="flex items-center gap-2">
                    <Checkbox
                      id={addOn.key}
                      checked={activeBoleta.addOns.includes(addOn.key)}
                      onCheckedChange={() => toggleAddOn(addOn.key)}
                      disabled={!!addOn.requires && !activeBoleta.addOns.includes(addOn.requires)}
                    />
                    <Label htmlFor={addOn.key} className="flex-1 font-normal">
                      {addOn.label}
                    </Label>
                    <span className="text-xs text-muted-foreground">+{formatCurrency(addOn.priceIncrement)}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <aside className="flex flex-col gap-3">
          <div className="rounded-xl border border-border p-4">
            <h3 className="mb-3 text-sm font-medium text-foreground">Tu selección</h3>
            {activeBoletas.length === 0 ? (
              <p className="text-sm text-muted-foreground">Elige {config.picks} números o más para armar una boleta.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {activeBoletas.map((b) => (
                  <div key={b.label} className="flex items-center justify-between rounded-lg bg-muted px-2.5 py-1.5 text-sm">
                    <span>
                      <span className="font-medium">{b.label}:</span> {b.numbers.join(", ")}
                    </span>
                    <span className="text-muted-foreground">{formatCurrency(calculateBoletaPrice(b, config, game.basePrice))}</span>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-3 text-xs text-muted-foreground">
              {effectiveSelectedDrawIds.length} sorteo(s) seleccionados · {formatCurrency(perDrawTotal)} por sorteo
            </p>
          </div>
        </aside>
      </div>

      <PurchaseBar
        total={grandTotal}
        disabled={activeBoletas.length === 0 || effectiveSelectedDrawIds.length === 0}
        ctaLabel={user ? "Jugar" : "Inicia sesión para jugar"}
        onPlay={onPlayClick}
      />

      <PurchaseDialog open={dialogOpen} onOpenChange={setDialogOpen} total={grandTotal} saldo={saldo} onConfirm={handleConfirm}>
        {activeBoletas.map((b) => (
          <div key={b.label} className="flex items-center justify-between">
            <span>
              Boleta {b.label}: {b.numbers.join(", ")}
            </span>
            <span className="text-muted-foreground">{formatCurrency(calculateBoletaPrice(b, config, game.basePrice))}</span>
          </div>
        ))}
        <div className="text-xs text-muted-foreground">{effectiveSelectedDrawIds.length} sorteo(s)</div>
      </PurchaseDialog>
    </div>
  );
}
