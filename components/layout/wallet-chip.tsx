"use client";

import Link from "next/link";
import { Wallet } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { useWalletStore } from "@/stores/wallet-store";
import { formatCurrency } from "@/lib/format";

export function WalletChip() {
  const user = useAuthStore((s) => s.user);
  const saldo = useWalletStore((s) => (user ? s.getWallet(user.id).saldo : 0));

  if (!user) return null;

  return (
    <Link
      href="/monedero"
      className="flex h-8 items-center gap-1.5 rounded-lg border border-border bg-accent/60 px-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent"
    >
      <Wallet className="size-3.5" />
      {formatCurrency(saldo)}
    </Link>
  );
}
