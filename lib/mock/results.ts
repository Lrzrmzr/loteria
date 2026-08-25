import { subHours } from "date-fns";
import { GAME_CATALOG, getGame } from "./games";
import { generateMatches } from "./engine-quiniela";
import { randomNumbers } from "./engine-pick";
import { generateTicketNumber, generateSerie } from "./engine-ticket";
import { drawIntervalHours, seedFromString } from "./draws";
import type {
  Game,
  PickConfig,
  QuinielaConfig,
  Result,
  Selection,
  Ticket,
  TicketConfig,
  TicketStatus,
  Winner,
} from "./types";

const resultsCache = new Map<string, Result[]>();

const WINNER_FIRST_NAMES = ["María", "José", "Ana", "Luis", "Carmen", "Jorge", "Laura", "Miguel", "Sofía", "Diego", "Valeria", "Ricardo"];
const WINNER_LAST_INITIALS = ["G.", "R.", "M.", "H.", "L.", "P.", "C.", "S.", "T.", "V."];

function jackpotFor(game: Game, index: number): number {
  const base = game.family === "quiniela" ? 20_000_000 : game.family === "pick" ? 5_000_000 : 1_000_000;
  return base + index * Math.round(base * 0.1);
}

/** Resultados pasados (sorteos ya celebrados), generados una vez por sesión. */
export function generatePastResults(gameSlug: string, count = 10): Result[] {
  const cached = resultsCache.get(gameSlug);
  if (cached) return cached;

  const game = getGame(gameSlug);
  if (!game) return [];

  const interval = drawIntervalHours(game.config.drawsPerWeek);
  const now = new Date();
  const startDrawNumber = 1000 + (seedFromString(gameSlug) % 4000);

  const results: Result[] = Array.from({ length: count }, (_, i) => {
    const celebration = subHours(now, interval * (i + 1));
    const drawNumber = startDrawNumber - (i + 1);
    const id = `${gameSlug}-${drawNumber}`;

    const result: Result = {
      id,
      gameSlug,
      drawNumber,
      celebrationDate: celebration.toISOString(),
      jackpot: jackpotFor(game, count - i),
    };

    if (game.family === "pick") {
      const config = game.config as PickConfig;
      result.combination = randomNumbers(config.picks, config.gridSize);
    } else if (game.family === "quiniela") {
      const config = game.config as QuinielaConfig;
      const matches = generateMatches(config.matchCount, seedFromString(id));
      result.matchResults = matches.map(() => (["L", "E", "V"] as const)[Math.floor(Math.random() * 3)]);
    } else {
      const config = game.config as TicketConfig;
      result.ticketNumber = generateTicketNumber(config.digits);
      result.ticketSerie = generateSerie();
      if (config.hasZodiacSign) result.zodiacSign = Math.floor(Math.random() * 12) + 1;
    }

    return result;
  });

  resultsCache.set(gameSlug, results);
  return results;
}

export function findResult(gameSlug: string, drawNumber: number): Result | undefined {
  return generatePastResults(gameSlug).find((r) => r.drawNumber === drawNumber);
}

let winnersCache: Winner[] | null = null;

/** Cintillo de ganadores recientes para el dashboard. */
export function generateWinners(): Winner[] {
  if (winnersCache) return winnersCache;

  const winners: Winner[] = [];
  for (const game of GAME_CATALOG) {
    const results = generatePastResults(game.slug, 3);
    const best = results[0];
    if (!best) continue;
    const name = `${WINNER_FIRST_NAMES[seedFromString(game.slug) % WINNER_FIRST_NAMES.length]} ${WINNER_LAST_INITIALS[seedFromString(best.id) % WINNER_LAST_INITIALS.length]}`;
    winners.push({
      id: `winner-${best.id}`,
      gameSlug: game.slug,
      drawNumber: best.drawNumber,
      name,
      prize: best.jackpot,
      date: best.celebrationDate,
      detail:
        game.family === "pick"
          ? (best.combination ?? []).join(" - ")
          : game.family === "quiniela"
            ? `${(best.matchResults ?? []).filter(Boolean).length} aciertos`
            : `Billete ${best.ticketNumber ?? ""}`,
    });
  }

  winnersCache = winners.sort(() => Math.random() - 0.5);
  return winnersCache;
}

export interface EvaluationOutcome {
  status: TicketStatus;
  prize: number;
}

/** Evalúa un boleto contra el resultado oficial de su sorteo (usado al sembrar historial demo). */
export function evaluateTicket(selection: Selection, price: number, game: Game, result: Result): EvaluationOutcome {
  if (selection.kind === "pick") {
    const config = game.config as PickConfig;
    const combo = result.combination ?? [];
    let bestMatches = 0;
    for (const boleta of selection.boletas) {
      const matches = boleta.numbers.filter((n) => combo.includes(n)).length;
      bestMatches = Math.max(bestMatches, matches);
    }
    if (bestMatches === config.picks) return { status: "ganador", prize: result.jackpot };
    if (bestMatches === config.picks - 1) return { status: "ganador", prize: Math.round(result.jackpot * 0.001) };
    if (bestMatches === config.picks - 2) return { status: "ganador", prize: price * 50 };
    return { status: "perdedor", prize: 0 };
  }

  if (selection.kind === "quiniela") {
    const config = game.config as QuinielaConfig;
    const official = result.matchResults ?? [];
    const hits = official.filter((letter, idx) => (selection.picks[idx + 1] ?? []).includes(letter)).length;
    const threshold = Math.ceil(config.matchCount * 0.75);
    if (hits === config.matchCount) return { status: "ganador", prize: result.jackpot };
    if (hits === config.matchCount - 1) return { status: "ganador", prize: Math.round(result.jackpot * 0.01) };
    if (hits === config.matchCount - 2) return { status: "ganador", prize: price * 100 };
    if (hits >= threshold) return { status: "ganador", prize: price * 10 };
    return { status: "perdedor", prize: 0 };
  }

  // ticket
  const config = game.config as TicketConfig;
  let prize = 0;
  for (const item of selection.items) {
    if (item.ticketNumber === result.ticketNumber) {
      prize += Math.round(result.jackpot * (item.fractions / config.fractionsPerTicket));
    } else if (item.ticketNumber.slice(-2) === (result.ticketNumber ?? "").slice(-2)) {
      prize += price * 5;
    }
  }
  return prize > 0 ? { status: "ganador", prize } : { status: "perdedor", prize: 0 };
}

export function ticketStatus(ticket: Pick<Ticket, "celebrationDate">): "pendiente" | "liquidado" {
  return new Date(ticket.celebrationDate).getTime() > Date.now() ? "pendiente" : "liquidado";
}
