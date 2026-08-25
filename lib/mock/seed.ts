import { useWalletStore } from "@/stores/wallet-store";
import { useTicketsStore } from "@/stores/tickets-store";
import { GAME_CATALOG } from "./games";
import { generatePastResults, evaluateTicket } from "./results";
import { randomNumbers } from "./engine-pick";
import { randomPicks } from "./engine-quiniela";
import { lookupTicket } from "./engine-ticket";
import { generateTicketCode } from "./code";
import { DEMO_EMAIL } from "./api";
import type { PickConfig, QuinielaConfig, Selection, Ticket, TicketConfig, WalletTx } from "./types";

function buildDemoTicket(gameSlug: string, userId: string): Ticket | null {
  const game = GAME_CATALOG.find((g) => g.slug === gameSlug);
  if (!game) return null;

  const results = generatePastResults(gameSlug, 5);
  const result = results[Math.floor(Math.random() * results.length)];
  if (!result) return null;

  let selection: Selection;
  let price = game.basePrice;

  if (game.family === "pick") {
    const config = game.config as PickConfig;
    selection = { kind: "pick", boletas: [{ label: "A", numbers: randomNumbers(config.picks, config.gridSize), addOns: [] }] };
  } else if (game.family === "quiniela") {
    const config = game.config as QuinielaConfig;
    selection = { kind: "quiniela", picks: randomPicks(config.matchCount), revancha: false };
  } else {
    const config = game.config as TicketConfig;
    const found = lookupTicket(String(Math.floor(Math.random() * 10 ** config.digits)), config);
    price = game.basePrice * 2;
    selection = {
      kind: "ticket",
      items: [{ ticketNumber: found.ticketNumber, serie: found.serie, fractions: 2, zodiacSign: found.zodiacSign }],
    };
  }

  const { status, prize } = evaluateTicket(selection, price, game, result);

  return {
    id: `seed-${gameSlug}-${result.drawNumber}`,
    code: generateTicketCode(),
    userId,
    gameSlug,
    drawId: `${gameSlug}-${result.drawNumber}`,
    drawNumber: result.drawNumber,
    celebrationDate: result.celebrationDate,
    purchaseDate: result.celebrationDate,
    family: game.family,
    selection,
    price,
    status,
    prize: status === "ganador" ? prize : undefined,
  };
}

function demoWalletHistory(): WalletTx[] {
  const now = Date.now();
  const day = 86_400_000;
  return [
    { id: "tx-1", type: "recarga", amount: 1000, date: new Date(now - 12 * day).toISOString(), description: "Recarga de monedero" },
    { id: "tx-2", type: "compra", amount: -60, date: new Date(now - 9 * day).toISOString(), description: "Compra Fortuna 6" },
    { id: "tx-3", type: "compra", amount: -40, date: new Date(now - 6 * day).toISOString(), description: "Compra Golazo 14" },
    { id: "tx-4", type: "premio", amount: 150, date: new Date(now - 4 * day).toISOString(), description: "Premio Rapidino" },
    { id: "tx-5", type: "compra", amount: -50, date: new Date(now - 2 * day).toISOString(), description: "Compra Constelación" },
  ];
}

const DEMO_GAME_SLUGS = ["fortuna-6", "golazo-14", "constelacion", "rapidino", "sorteo-especial"];

/**
 * Puebla monedero + historial de boletos para una cuenta, si aún no tiene datos
 * (idempotente: no pisa el saldo/historial de una cuenta ya existente).
 */
export function ensureUserSeed(user: { id: string; email: string }) {
  const wallet = useWalletStore.getState();
  const tickets = useTicketsStore.getState();

  if (user.email === DEMO_EMAIL) {
    wallet.initWallet(user.id, 1000, demoWalletHistory());
    const demoTickets = DEMO_GAME_SLUGS.map((slug) => buildDemoTicket(slug, user.id)).filter(
      (t): t is Ticket => t !== null,
    );
    tickets.seedTickets(user.id, demoTickets);
    return;
  }

  wallet.initWallet(user.id, 200, [
    {
      id: `tx-welcome-${user.id}`,
      type: "recarga",
      amount: 200,
      date: new Date().toISOString(),
      description: "Bono de bienvenida",
    },
  ]);
}
