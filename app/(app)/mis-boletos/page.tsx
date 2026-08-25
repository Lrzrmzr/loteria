"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Ticket as TicketIcon } from "lucide-react";
import { RequireAuth } from "@/components/auth/require-auth";
import { useAuthStore } from "@/stores/auth-store";
import { useTicketsStore, emptyTickets } from "@/stores/tickets-store";
import { FamilyFilter, type FamilyValue } from "@/components/games/family-filter";
import { TicketCard } from "@/components/tickets/ticket-card";
import { Button } from "@/components/ui/button";

function MisBoletosContent() {
  const user = useAuthStore((s) => s.user);
  const tickets = useTicketsStore((s) => (user ? s.getTickets(user.id) : emptyTickets));
  const [family, setFamily] = useState<FamilyValue>("todos");

  const filtered = useMemo(
    () =>
      [...tickets]
        .sort((a, b) => new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime())
        .filter((t) => family === "todos" || t.family === family),
    [tickets, family],
  );

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-heading text-2xl font-semibold">Mis boletos</h1>
        <p className="text-sm text-muted-foreground">Historial de tus compras y su estado.</p>
      </div>

      <FamilyFilter value={family} onChange={setFamily} />

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border py-16 text-center">
          <TicketIcon className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Aún no tienes boletos en esta categoría.</p>
          <Button render={<Link href="/juegos" />} nativeButton={false}>Ver juegos</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function MisBoletosPage() {
  return (
    <RequireAuth>
      <MisBoletosContent />
    </RequireAuth>
  );
}
