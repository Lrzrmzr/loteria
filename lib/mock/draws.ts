import { addHours } from "date-fns";
import { getGame } from "./games";
import { generateMatches } from "./engine-quiniela";
import type { Draw, Game, QuinielaConfig } from "./types";

const upcomingCache = new Map<string, Draw[]>();

export function seedFromString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

function jackpotFor(game: Game, index: number): number {
  const base = game.family === "quiniela" ? 20_000_000 : game.family === "pick" ? 5_000_000 : 1_000_000;
  return base + index * Math.round(base * 0.12);
}

export function drawIntervalHours(drawsPerWeek: number): number {
  return Math.max(4, Math.round((7 * 24) / drawsPerWeek));
}

/** Sorteos futuros disponibles para jugar. Se generan una sola vez por sesión de navegador. */
export function generateUpcomingDraws(gameSlug: string, count = 6): Draw[] {
  const cacheKey = gameSlug;
  const cached = upcomingCache.get(cacheKey);
  if (cached) return cached;

  const game = getGame(gameSlug);
  if (!game) return [];

  const interval = drawIntervalHours(game.config.drawsPerWeek);
  const now = new Date();
  const startDrawNumber = 1000 + (seedFromString(gameSlug) % 4000);

  const draws: Draw[] = Array.from({ length: count }, (_, i) => {
    const celebration = addHours(now, interval * (i + 1));
    const close = addHours(celebration, -2);
    const drawNumber = startDrawNumber + i;
    const draw: Draw = {
      id: `${gameSlug}-${drawNumber}`,
      gameSlug,
      drawNumber,
      celebrationDate: celebration.toISOString(),
      closeDate: close.toISOString(),
      price: game.basePrice,
      jackpot: jackpotFor(game, i),
    };
    if (game.family === "quiniela") {
      draw.matches = generateMatches((game.config as QuinielaConfig).matchCount, seedFromString(draw.id));
    }
    return draw;
  });

  upcomingCache.set(cacheKey, draws);
  return draws;
}

export function findDraw(gameSlug: string, drawId: string): Draw | undefined {
  return generateUpcomingDraws(gameSlug).find((d) => d.id === drawId);
}
