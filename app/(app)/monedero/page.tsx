"use client";

import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Gift, Loader2, Wallet } from "lucide-react";
import { toast } from "sonner";
import { RequireAuth } from "@/components/auth/require-auth";
import { useAuthStore } from "@/stores/auth-store";
import { useWalletStore } from "@/stores/wallet-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, formatDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { WalletTxType } from "@/lib/mock/types";

const PRESETS = [100, 200, 500, 1000];

const TX_ICON: Record<WalletTxType, typeof ArrowDownLeft> = {
  recarga: ArrowDownLeft,
  premio: Gift,
  compra: ArrowUpRight,
  retiro: ArrowUpRight,
};

const TX_LABEL: Record<WalletTxType, string> = {
  recarga: "Recarga",
  premio: "Premio",
  compra: "Compra",
  retiro: "Retiro",
};

function MonederoContent() {
  const user = useAuthStore((s) => s.user)!;
  const wallet = useWalletStore((s) => s.getWallet(user.id));
  const recharge = useWalletStore((s) => s.recharge);
  const [amount, setAmount] = useState<number | null>(null);
  const [custom, setCustom] = useState("");
  const [loading, setLoading] = useState(false);

  const selectedAmount = amount ?? Number(custom) ?? 0;

  async function handleRecharge() {
    if (!selectedAmount || selectedAmount <= 0) return;
    setLoading(true);
    try {
      await recharge(user.id, selectedAmount);
      toast.success(`Recargaste ${formatCurrency(selectedAmount)} a tu monedero`);
      setAmount(null);
      setCustom("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold">Monedero</h1>
        <p className="text-sm text-muted-foreground">Recarga y consulta tu historial de movimientos.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet className="size-4" /> Saldo disponible
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="font-heading text-3xl font-semibold">{formatCurrency(wallet.saldo)}</p>

            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium text-foreground">Recargar monedero</p>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setAmount(p);
                      setCustom("");
                    }}
                    className={cn(
                      "rounded-lg border px-3 py-1.5 text-sm font-medium",
                      amount === p ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted",
                    )}
                  >
                    {formatCurrency(p)}
                  </button>
                ))}
              </div>
              <Input
                placeholder="Otro monto"
                inputMode="numeric"
                value={custom}
                onChange={(e) => {
                  setCustom(e.target.value.replace(/\D/g, ""));
                  setAmount(null);
                }}
              />
              <Button onClick={handleRecharge} disabled={loading || selectedAmount <= 0}>
                {loading && <Loader2 className="animate-spin" />}
                Recargar {selectedAmount > 0 ? formatCurrency(selectedAmount) : ""}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Historial de movimientos</CardTitle>
          </CardHeader>
          <CardContent className="flex max-h-96 flex-col gap-1 overflow-y-auto">
            {wallet.transacciones.length === 0 && (
              <p className="text-sm text-muted-foreground">Aún no tienes movimientos.</p>
            )}
            {wallet.transacciones.map((tx) => {
              const Icon = TX_ICON[tx.type];
              const positive = tx.amount >= 0;
              return (
                <div key={tx.id} className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-muted">
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full",
                      positive ? "bg-brand-success/15 text-brand-success" : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Icon className="size-4" />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-medium text-foreground">
                      {TX_LABEL[tx.type]} · {tx.description}
                    </span>
                    <span className="text-xs text-muted-foreground">{formatDateTime(tx.date)}</span>
                  </div>
                  <span className={cn("shrink-0 text-sm font-medium", positive ? "text-brand-success" : "text-foreground")}>
                    {positive ? "+" : ""}
                    {formatCurrency(tx.amount)}
                  </span>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function MonederoPage() {
  return (
    <RequireAuth>
      <MonederoContent />
    </RequireAuth>
  );
}
