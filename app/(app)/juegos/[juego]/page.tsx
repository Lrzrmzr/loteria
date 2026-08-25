import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GAME_CATALOG, getGame } from "@/lib/mock/games";
import { PickPlayground } from "@/components/games/pick/pick-playground";
import { QuinielaPlayground } from "@/components/games/quiniela/quiniela-playground";
import { TicketPlayground } from "@/components/games/ticket/ticket-playground";

export function generateStaticParams() {
  return GAME_CATALOG.map((game) => ({ juego: game.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ juego: string }> }): Promise<Metadata> {
  const { juego } = await params;
  const game = getGame(juego);
  return { title: game ? `${game.name} | Azaria` : "Juego no encontrado | Azaria" };
}

export default async function PlayGamePage({ params }: { params: Promise<{ juego: string }> }) {
  const { juego } = await params;
  const game = getGame(juego);
  if (!game) notFound();

  if (game.family === "pick") return <PickPlayground game={game} />;
  if (game.family === "quiniela") return <QuinielaPlayground game={game} />;
  return <TicketPlayground game={game} />;
}
