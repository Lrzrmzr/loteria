"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuthStore } from "@/stores/auth-store";
import { useWalletStore, emptyWallet } from "@/stores/wallet-store";
import { useTicketsStore } from "@/stores/tickets-store";
import { generateTicketCode } from "@/lib/mock/code";
import { downloadReceipt } from "@/lib/mock/receipt";
import type { Draw, Game, Selection, Ticket } from "@/lib/mock/types";

interface PurchaseItem {
  draw: Draw;
  selection: Selection;
  price: number;
}

export function usePurchase(game: Game) {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const wallet = useWalletStore((s) => (user ? s.getWallet(user.id) : emptyWallet));
  const pay = useWalletStore((s) => s.pay);
  const addTicket = useTicketsStore((s) => s.addTicket);

  function goToLogin() {
    router.push(`/login?redirect=/juegos/${game.slug}`);
  }

  async function purchase(items: PurchaseItem[]) {
    if (!user) {
      goToLogin();
      return;
    }

    const total = items.reduce((sum, item) => sum + item.price, 0);
    if (wallet.saldo < total) {
      throw new Error("Saldo insuficiente. Recarga tu monedero para continuar.");
    }

    const tickets: Ticket[] = [];
    for (const item of items) {
      const paid = await pay(user.id, item.price, `Compra ${game.name}`);
      if (!paid) throw new Error("Saldo insuficiente. Recarga tu monedero para continuar.");

      const ticket: Ticket = {
        id: `ticket-${Date.now()}-${tickets.length}`,
        code: generateTicketCode(),
        userId: user.id,
        gameSlug: game.slug,
        drawId: item.draw.id,
        drawNumber: item.draw.drawNumber,
        celebrationDate: item.draw.celebrationDate,
        purchaseDate: new Date().toISOString(),
        family: game.family,
        selection: item.selection,
        price: item.price,
        status: "pendiente",
      };
      addTicket(user.id, ticket);
      tickets.push(ticket);
    }

    for (const ticket of tickets) {
      await downloadReceipt(ticket, game);
    }

    toast.success(
      tickets.length > 1 ? `¡Compra realizada! Se generaron ${tickets.length} boletos.` : "¡Compra realizada! Descargamos tu comprobante.",
    );
    router.push("/mis-boletos");
  }

  return { purchase, user, saldo: wallet.saldo, goToLogin };
}
