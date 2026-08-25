"use client";

import { useState } from "react";
import useSWR from "swr";
import { Dice5, Minus, Plus, Search, Trash2 } from "lucide-react";
import { fakeApi } from "@/lib/mock/api";
import type { Game, TicketConfig, TicketPurchaseItem } from "@/lib/mock/types";
import { calculateItemPrice, calculateTotalPrice, lookupTicket, randomTicket, type TicketLookupResult } from "@/lib/mock/engine-ticket";
import { GameBanner } from "@/components/games/game-banner";
import { DrawSelector } from "@/components/games/draw-selector";
import { PurchaseBar } from "@/components/games/purchase-bar";
import { PurchaseDialog } from "@/components/games/purchase-dialog";
import { usePurchase } from "@/components/games/use-purchase";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ZODIAC_SIGNS } from "@/lib/mock/games";
import { formatCurrency } from "@/lib/format";

export function TicketPlayground({ game }: { game: Game }) {
  const config = game.config as TicketConfig;
  const { data: draws, isLoading } = useSWR(`draws:${game.slug}`, () => fakeApi.getUpcomingDraws(game.slug));

  const [drawId, setDrawId] = useState<string | null>(null);
  const [manualNumber, setManualNumber] = useState("");
  const [found, setFound] = useState<TicketLookupResult | null>(null);
  const [fractions, setFractions] = useState(1);
  const [cart, setCart] = useState<TicketPurchaseItem[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);

  const { purchase, user, saldo, goToLogin } = usePurchase(game);

  const effectiveDrawId = drawId ?? draws?.[0]?.id ?? null;
  const draw = draws?.find((d) => d.id === effectiveDrawId);
  const total = calculateTotalPrice(cart, game.basePrice);
  const cartFull = cart.length >= config.maxTicketsPerPurchase;

  function handleSearch() {
    if (!manualNumber) return;
    const result = lookupTicket(manualNumber, config);
    setFound(result);
    setFractions(1);
  }

  function handleRandom() {
    const result = randomTicket(config);
    setFound(result);
    setManualNumber(result.ticketNumber);
    setFractions(1);
  }

  function addToCart() {
    if (!found || cartFull) return;
    setCart((prev) => [
      ...prev,
      { ticketNumber: found.ticketNumber, serie: found.serie, fractions, zodiacSign: found.zodiacSign },
    ]);
    setFound(null);
    setManualNumber("");
  }

  function removeFromCart(index: number) {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleConfirm() {
    if (!draw) return;
    await purchase([{ draw, selection: { kind: "ticket", items: cart }, price: total }]);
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
            <h2 className="text-sm font-medium text-foreground">Elige el sorteo</h2>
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

          <section className="flex flex-col gap-3 rounded-xl border border-border p-4">
            <h2 className="text-sm font-medium text-foreground">Busca tu billete</h2>
            <div className="flex gap-2">
              <Input
                value={manualNumber}
                onChange={(e) => setManualNumber(e.target.value.replace(/\D/g, "").slice(0, config.digits))}
                placeholder={"0".repeat(config.digits)}
                className="font-mono tracking-widest"
              />
              <Button variant="outline" onClick={handleSearch} disabled={manualNumber.length === 0}>
                <Search /> Buscar
              </Button>
              <Button variant="secondary" onClick={handleRandom}>
                <Dice5 /> Aleatorio
              </Button>
            </div>

            {found && (
              <div className="flex flex-col gap-3 rounded-lg bg-muted p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-mono text-base font-semibold tracking-widest text-foreground">
                    {found.ticketNumber}
                  </span>
                  <span className="text-muted-foreground">Serie {found.serie}</span>
                </div>
                {found.zodiacSign && (
                  <p className="text-xs text-muted-foreground">Signo: {ZODIAC_SIGNS[found.zodiacSign - 1]}</p>
                )}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Cachitos a comprar</span>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon-sm"
                      onClick={() => setFractions((f) => Math.max(1, f - 1))}
                    >
                      <Minus />
                    </Button>
                    <span className="w-6 text-center text-sm font-medium">{fractions}</span>
                    <Button
                      variant="outline"
                      size="icon-sm"
                      onClick={() => setFractions((f) => Math.min(found.availableFractions, f + 1))}
                    >
                      <Plus />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">
                    {formatCurrency(calculateItemPrice({ ticketNumber: found.ticketNumber, serie: found.serie, fractions }, game.basePrice))}
                  </span>
                </div>
                <Button onClick={addToCart} disabled={cartFull}>
                  {cartFull ? `Máximo ${config.maxTicketsPerPurchase} billetes` : "Agregar billete"}
                </Button>
              </div>
            )}
          </section>
        </div>

        <aside className="flex flex-col gap-3">
          <div className="rounded-xl border border-border p-4">
            <h3 className="mb-3 text-sm font-medium text-foreground">Tu carrito</h3>
            {cart.length === 0 ? (
              <p className="text-sm text-muted-foreground">Busca un billete para agregarlo aquí.</p>
            ) : (
              <div className="flex flex-col gap-2">
                {cart.map((item, i) => (
                  <div key={`${item.ticketNumber}-${i}`} className="flex items-center justify-between rounded-lg bg-muted px-2.5 py-1.5 text-sm">
                    <span className="font-mono">
                      {item.ticketNumber} · {item.fractions}c
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">{formatCurrency(calculateItemPrice(item, game.basePrice))}</span>
                      <button type="button" onClick={() => removeFromCart(i)} className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      <PurchaseBar
        total={total}
        disabled={cart.length === 0 || !draw}
        ctaLabel={user ? "Jugar" : "Inicia sesión para jugar"}
        onPlay={onPlayClick}
      />

      <PurchaseDialog open={dialogOpen} onOpenChange={setDialogOpen} total={total} saldo={saldo} onConfirm={handleConfirm}>
        {cart.map((item, i) => (
          <div key={`${item.ticketNumber}-${i}`} className="flex items-center justify-between">
            <span>
              Billete {item.ticketNumber} · {item.fractions} cachitos
            </span>
            <span className="text-muted-foreground">{formatCurrency(calculateItemPrice(item, game.basePrice))}</span>
          </div>
        ))}
      </PurchaseDialog>
    </div>
  );
}
