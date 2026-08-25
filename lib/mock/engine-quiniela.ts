import type { QuinielaConfig, QuinielaMatch } from "./types";

export type MatchPick = ("L" | "E" | "V")[];
export type PicksMap = Record<number, MatchPick>;

const TEAM_POOL = [
  "Halcones del Norte", "Titanes del Sur", "Águilas Doradas", "Lobos Grises",
  "Tigres del Río", "Cóndores FC", "Serpientes Azules", "Toros del Valle",
  "Panteras Negras", "Dragones Rojos", "Furia Celeste", "Relámpagos FC",
  "Guerreros del Sol", "Marea Verde", "Centinelas FC", "Vikingos del Norte",
  "Fénix Dorado", "Estrella Polar", "Rayo Nocturno", "Cometas FC",
  "Osos Pardos", "Escorpiones FC", "Gaviotas del Puerto", "Leones del Desierto",
  "Ballenas Azules", "Búhos Nocturnos", "Cascada FC", "Trueno Real",
  "Puma Salvaje", "Ciclones FC",
];

export function generateMatches(matchCount: number, seed: number): QuinielaMatch[] {
  const pool = [...TEAM_POOL];
  // baraja determinística por seed para que el mismo sorteo siempre tenga los mismos partidos
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const matches: QuinielaMatch[] = [];
  for (let i = 0; i < matchCount; i++) {
    matches.push({ num: i + 1, local: pool[(i * 2) % pool.length], visitante: pool[(i * 2 + 1) % pool.length] });
  }
  return matches;
}

export function countDoblesTriples(picks: PicksMap): { dobles: number; triples: number } {
  let dobles = 0;
  let triples = 0;
  for (const key of Object.keys(picks)) {
    const len = picks[Number(key)]?.length ?? 0;
    if (len === 2) dobles++;
    if (len >= 3) triples++;
  }
  return { dobles, triples };
}

export function isValidPicks(picks: PicksMap, config: QuinielaConfig): boolean {
  const filled = Object.keys(picks).length === config.matchCount && Object.values(picks).every((p) => p.length >= 1);
  if (!filled) return false;
  const { dobles, triples } = countDoblesTriples(picks);
  return dobles <= config.maxDobles && triples <= config.maxTriples;
}

export function calculatePoolPrice(picks: PicksMap, basePrice: number): number {
  const { dobles, triples } = countDoblesTriples(picks);
  return Math.pow(2, dobles) * Math.pow(3, triples) * basePrice;
}

export function calculateTotalPrice(picks: PicksMap, config: QuinielaConfig, basePrice: number, revanchaPicks?: PicksMap): number {
  let total = calculatePoolPrice(picks, basePrice);
  if (config.hasRevancha && revanchaPicks && Object.keys(revanchaPicks).length > 0) {
    total += calculatePoolPrice(revanchaPicks, basePrice);
  }
  return total;
}

export function randomPicks(matchCount: number): PicksMap {
  const letters: ("L" | "E" | "V")[] = ["L", "E", "V"];
  const picks: PicksMap = {};
  for (let i = 1; i <= matchCount; i++) {
    picks[i] = [letters[Math.floor(Math.random() * letters.length)]];
  }
  return picks;
}

export function emptyPicks(matchCount: number): PicksMap {
  const picks: PicksMap = {};
  for (let i = 1; i <= matchCount; i++) picks[i] = [];
  return picks;
}
