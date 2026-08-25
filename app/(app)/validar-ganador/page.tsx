"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, ShieldCheck, XCircle } from "lucide-react";
import { useTicketsStore } from "@/stores/tickets-store";
import { getGame } from "@/lib/mock/games";
import { GameIcon } from "@/components/games/game-icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { formatCurrency, formatDateTime } from "@/lib/format";
import type { Ticket } from "@/lib/mock/types";

const schema = z.object({ code: z.string().min(1, "Ingresa el código de tu boleto") });
type FormValues = z.infer<typeof schema>;

export default function ValidarGanadorPage() {
  const findByCode = useTicketsStore((s) => s.findByCode);
  const [result, setResult] = useState<"idle" | "found" | "not-found">("idle");
  const [ticket, setTicket] = useState<Ticket | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    await new Promise((r) => setTimeout(r, 500));
    const found = findByCode(values.code);
    if (found) {
      setTicket(found);
      setResult("found");
    } else {
      setTicket(null);
      setResult("not-found");
    }
  }

  const game = ticket ? getGame(ticket.gameSlug) : null;

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-6 px-4 py-10">
      <div className="flex flex-col items-center gap-2 text-center">
        <ShieldCheck className="size-8 text-primary" />
        <h1 className="font-heading text-2xl font-semibold">Validar boleto</h1>
        <p className="text-sm text-muted-foreground">
          Ingresa el código de folio de tu boleto para consultar su estado.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Código de boleto</CardTitle>
          <CardDescription>Lo encuentras en tu comprobante, con el formato AZR-XXXXXX-0000.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2" noValidate>
            <div className="flex-1">
              <Label htmlFor="code" className="sr-only">
                Código
              </Label>
              <Input id="code" placeholder="AZR-XXXXXX-0000" className="font-mono uppercase" {...register("code")} />
              {errors.code && <p className="mt-1 text-xs text-destructive">{errors.code.message}</p>}
            </div>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="animate-spin" />}
              Validar
            </Button>
          </form>
        </CardContent>
      </Card>

      {result === "found" && ticket && game && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-6 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-brand-success/15 text-brand-success">
              <CheckCircle2 className="size-6" />
            </span>
            <div className="flex items-center gap-2">
              <GameIcon name={game.icon} className="size-4" />
              <p className="text-sm font-medium text-foreground">{game.name} · Sorteo {ticket.drawNumber}</p>
            </div>
            <p className="text-sm text-muted-foreground">Fecha del sorteo: {formatDateTime(ticket.celebrationDate)}</p>
            <p className="text-sm text-muted-foreground">Fecha de compra: {formatDateTime(ticket.purchaseDate)}</p>
            <p className="text-sm font-medium text-foreground">
              Estado:{" "}
              {ticket.status === "pendiente" ? "Pendiente de sorteo" : ticket.status === "ganador" ? "¡Ganador!" : "No ganador"}
            </p>
            {ticket.status === "ganador" && ticket.prize && (
              <p className="font-heading text-xl font-semibold text-brand-success">{formatCurrency(ticket.prize)}</p>
            )}
          </CardContent>
        </Card>
      )}

      {result === "not-found" && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-6 text-center">
            <span className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
              <XCircle className="size-6" />
            </span>
            <p className="text-sm text-foreground">No encontramos ningún boleto con ese código.</p>
            <p className="text-xs text-muted-foreground">Verifica que el folio esté completo y sin espacios.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
