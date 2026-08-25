"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { Loader2, Wallet, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { formatCurrency } from "@/lib/format";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export function PurchaseDialog({
  open,
  onOpenChange,
  total,
  saldo,
  children,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  total: number;
  saldo: number;
  children: ReactNode;
  onConfirm: () => Promise<void>;
}) {
  const [loading, setLoading] = useState(false);
  const insufficient = saldo < total;

  async function handleConfirm() {
    setLoading(true);
    try {
      await onConfirm();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "No se pudo completar la compra");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Confirmar compra</DialogTitle>
          <DialogDescription>Revisa tu boleto antes de pagar con tu monedero.</DialogDescription>
        </DialogHeader>

        <div className="flex max-h-64 flex-col gap-2 overflow-y-auto rounded-lg border border-border p-3 text-sm">
          {children}
        </div>

        <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-sm">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Wallet className="size-4" /> Saldo disponible
          </span>
          <span className="font-medium text-foreground">{formatCurrency(saldo)}</span>
        </div>

        <div className="flex items-center justify-between rounded-lg bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground">
          <span>Total a pagar</span>
          <span className="font-heading text-base">{formatCurrency(total)}</span>
        </div>

        {insufficient && (
          <div className="flex items-start gap-2 rounded-lg bg-destructive/10 p-3 text-xs text-destructive">
            <TriangleAlert className="mt-0.5 size-4 shrink-0" />
            <span>
              Te faltan {formatCurrency(total - saldo)} en tu monedero. Recárgalo para completar la compra.
            </span>
          </div>
        )}

        <DialogFooter>
          {insufficient ? (
            <Button render={<Link href="/monedero" />} nativeButton={false} className="w-full sm:w-auto">
              Recargar monedero
            </Button>
          ) : (
            <Button onClick={handleConfirm} disabled={loading} className="w-full sm:w-auto">
              {loading && <Loader2 className="animate-spin" />}
              Pagar con monedero
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
