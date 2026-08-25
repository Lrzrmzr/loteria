import type { Game, PickConfig, QuinielaConfig, TicketConfig } from "./types";

const pick = (config: PickConfig): PickConfig => config;
const quiniela = (config: QuinielaConfig): QuinielaConfig => config;
const ticket = (config: TicketConfig): TicketConfig => config;

/**
 * Catálogo completo de juegos de Azaria. Nombres e identidad son ficticios;
 * la mecánica de cada familia replica la del producto original (ver plan).
 */
export const GAME_CATALOG: Game[] = [
  // ---------- familia "pick": tablero de números ----------
  {
    slug: "fortuna-6",
    name: "Fortuna 6",
    tagline: "Elige tus números de la suerte y multiplica tus boletas.",
    family: "pick",
    gradientFrom: "#5b3df6",
    gradientTo: "#2a1b7a",
    icon: "Sparkles",
    basePrice: 15,
    favorite: true,
    config: pick({
      gridSize: 56,
      picks: 6,
      pickOptions: [6, 7, 8, 9, 10],
      maxBoletas: 6,
      addOns: [
        { key: "revancha", label: "Revancha", priceIncrement: 5 },
        { key: "revanchita", label: "Revanchita", priceIncrement: 5, requires: "revancha" },
      ],
      drawsPerWeek: 2,
    }),
  },
  {
    slug: "fortuna-retro",
    name: "Fortuna Retro",
    tagline: "El clásico sorteo de números, sin complicaciones.",
    family: "pick",
    gradientFrom: "#cc2a37",
    gradientTo: "#830a35",
    icon: "Clover",
    basePrice: 15,
    config: pick({
      gridSize: 39,
      picks: 6,
      maxBoletas: 6,
      drawsPerWeek: 2,
    }),
  },
  {
    slug: "rapidino",
    name: "Rapidino",
    tagline: "Sorteos rápidos, varias veces al día.",
    family: "pick",
    gradientFrom: "#1682e3",
    gradientTo: "#1b53a1",
    icon: "Zap",
    basePrice: 10,
    favorite: true,
    config: pick({
      gridSize: 30,
      picks: 3,
      maxBoletas: 4,
      drawsPerWeek: 14,
    }),
  },
  {
    slug: "destello",
    name: "Destello",
    tagline: "Un chispazo de suerte, dos veces al día.",
    family: "pick",
    gradientFrom: "#3e74d4",
    gradientTo: "#27467d",
    icon: "Flame",
    basePrice: 10,
    config: pick({
      gridSize: 28,
      picks: 5,
      maxBoletas: 4,
      drawsPerWeek: 14,
    }),
  },
  {
    slug: "gato-de-la-suerte",
    name: "Gato de la Suerte",
    tagline: "El sorteo felino con premios instantáneos.",
    family: "pick",
    gradientFrom: "#af57bb",
    gradientTo: "#711d79",
    icon: "Cat",
    basePrice: 10,
    config: pick({
      gridSize: 20,
      picks: 4,
      maxBoletas: 4,
      drawsPerWeek: 7,
    }),
  },

  // ---------- familia "quiniela": pronóstico deportivo ----------
  {
    slug: "golazo-14",
    name: "Golazo 14",
    tagline: "Pronostica 14 partidos y ve por el acumulado.",
    family: "quiniela",
    gradientFrom: "#23c432",
    gradientTo: "#1e8728",
    icon: "Goal",
    basePrice: 15,
    favorite: true,
    config: quiniela({
      matchCount: 14,
      hasRevancha: true,
      maxDobles: 8,
      maxTriples: 5,
      drawsPerWeek: 1,
    }),
  },
  {
    slug: "golazo-entre-semana",
    name: "Golazo Entre Semana",
    tagline: "Tu quiniela de entre semana, 7 partidos.",
    family: "quiniela",
    gradientFrom: "#23c432",
    gradientTo: "#1e8728",
    icon: "Trophy",
    basePrice: 15,
    config: quiniela({
      matchCount: 7,
      hasRevancha: false,
      maxDobles: 6,
      maxTriples: 3,
      drawsPerWeek: 1,
    }),
  },

  // ---------- familia "ticket": billete preimpreso ----------
  {
    slug: "sorteo-especial",
    name: "Sorteo Especial",
    tagline: "Elige tu billete y participa por el premio especial.",
    family: "ticket",
    gradientFrom: "#36b0ff",
    gradientTo: "#0072b9",
    icon: "Ticket",
    basePrice: 20,
    config: ticket({ digits: 5, fractionsPerTicket: 20, hasZodiacSign: false, maxTicketsPerPurchase: 2, drawsPerWeek: 3 }),
  },
  {
    slug: "el-consentido",
    name: "El Consentido",
    tagline: "El sorteo favorito de temporada.",
    family: "ticket",
    gradientFrom: "#ec3c47",
    gradientTo: "#902329",
    icon: "Gem",
    basePrice: 20,
    config: ticket({ digits: 5, fractionsPerTicket: 20, hasZodiacSign: false, maxTicketsPerPurchase: 2, drawsPerWeek: 2 }),
  },
  {
    slug: "gran-bonanza",
    name: "Gran Bonanza",
    tagline: "El gran sorteo con el mayor acumulado del año.",
    family: "ticket",
    gradientFrom: "#e731ac",
    gradientTo: "#af0879",
    icon: "Crown",
    basePrice: 30,
    config: ticket({ digits: 7, fractionsPerTicket: 20, hasZodiacSign: false, maxTicketsPerPurchase: 2, drawsPerWeek: 1 }),
  },
  {
    slug: "gran-magno",
    name: "Gran Magno",
    tagline: "Sorteo magno con premios mayores garantizados.",
    family: "ticket",
    gradientFrom: "#8a21c6",
    gradientTo: "#541275",
    icon: "Award",
    basePrice: 25,
    config: ticket({ digits: 5, fractionsPerTicket: 20, hasZodiacSign: false, maxTicketsPerPurchase: 2, drawsPerWeek: 2 }),
  },
  {
    slug: "el-grande",
    name: "El Grande",
    tagline: "Un billete, un gran premio.",
    family: "ticket",
    gradientFrom: "#fbb502",
    gradientTo: "#8a4103",
    icon: "Star",
    basePrice: 20,
    config: ticket({ digits: 5, fractionsPerTicket: 20, hasZodiacSign: false, maxTicketsPerPurchase: 2, drawsPerWeek: 3 }),
  },
  {
    slug: "cumbre",
    name: "Cumbre",
    tagline: "Llega a la cima con el sorteo Cumbre.",
    family: "ticket",
    gradientFrom: "#009d18",
    gradientTo: "#026a11",
    icon: "Mountain",
    basePrice: 20,
    config: ticket({ digits: 5, fractionsPerTicket: 20, hasZodiacSign: false, maxTicketsPerPurchase: 2, drawsPerWeek: 3 }),
  },
  {
    slug: "constelacion",
    name: "Constelación",
    tagline: "Elige tu signo y deja que las estrellas decidan.",
    family: "ticket",
    gradientFrom: "#db0fa3",
    gradientTo: "#700051",
    icon: "Moon",
    basePrice: 20,
    favorite: true,
    config: ticket({ digits: 5, fractionsPerTicket: 20, hasZodiacSign: true, maxTicketsPerPurchase: 2, drawsPerWeek: 2 }),
  },
  {
    slug: "constelacion-especial",
    name: "Constelación Especial",
    tagline: "La edición especial del sorteo zodiacal.",
    family: "ticket",
    gradientFrom: "#e16e0d",
    gradientTo: "#934707",
    icon: "Orbit",
    basePrice: 25,
    config: ticket({ digits: 5, fractionsPerTicket: 20, hasZodiacSign: true, maxTicketsPerPurchase: 2, drawsPerWeek: 1 }),
  },
];

export function getGame(slug: string): Game | undefined {
  return GAME_CATALOG.find((g) => g.slug === slug);
}

export function getGamesByFamily(family: Game["family"] | "todos"): Game[] {
  return family === "todos" ? GAME_CATALOG : GAME_CATALOG.filter((g) => g.family === family);
}

export const FAMILY_LABELS: Record<Game["family"], string> = {
  pick: "Números",
  quiniela: "Pronóstico deportivo",
  ticket: "Billetes",
};

export const ZODIAC_SIGNS = [
  "Aries", "Tauro", "Géminis", "Cáncer", "Leo", "Virgo",
  "Libra", "Escorpio", "Sagitario", "Capricornio", "Acuario", "Piscis",
];
