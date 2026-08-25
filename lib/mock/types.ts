// Tipos compartidos de la capa mock de Azaria.
// No hay backend real: todo lo que consume la UI pasa por estas formas de datos.

export type GameFamily = "pick" | "quiniela" | "ticket";

export interface PickAddOn {
  key: string;
  label: string;
  priceIncrement: number;
  /** key del add-on del que depende (ej. "revanchita" requiere "revancha") */
  requires?: string;
}

export interface PickConfig {
  gridSize: number;
  picks: number;
  pickOptions?: number[];
  maxBoletas: number;
  addOns?: PickAddOn[];
  drawsPerWeek: number;
}

export interface QuinielaConfig {
  matchCount: number;
  hasRevancha: boolean;
  maxDobles: number;
  maxTriples: number;
  drawsPerWeek: number;
}

export interface TicketConfig {
  digits: number;
  fractionsPerTicket: number;
  hasZodiacSign: boolean;
  maxTicketsPerPurchase: number;
  drawsPerWeek: number;
}

export type GameConfig = PickConfig | QuinielaConfig | TicketConfig;

export interface Game {
  slug: string;
  name: string;
  tagline: string;
  family: GameFamily;
  gradientFrom: string;
  gradientTo: string;
  icon: string;
  basePrice: number;
  favorite?: boolean;
  config: GameConfig;
}

export interface QuinielaMatch {
  num: number;
  local: string;
  visitante: string;
}

export interface Draw {
  id: string;
  gameSlug: string;
  drawNumber: number;
  celebrationDate: string;
  closeDate: string;
  price: number;
  jackpot: number;
  matches?: QuinielaMatch[];
}

export interface Result {
  id: string;
  gameSlug: string;
  drawNumber: number;
  celebrationDate: string;
  jackpot: number;
  combination?: number[];
  addOnCombinations?: Record<string, number[]>;
  matchResults?: ("L" | "E" | "V")[];
  ticketNumber?: string;
  ticketSerie?: string;
  zodiacSign?: number;
}

export interface Winner {
  id: string;
  gameSlug: string;
  drawNumber: number;
  name: string;
  prize: number;
  date: string;
  detail: string;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  createdAt: string;
}

export type WalletTxType = "recarga" | "compra" | "premio" | "retiro";

export interface WalletTx {
  id: string;
  type: WalletTxType;
  amount: number;
  date: string;
  description: string;
}

export type TicketStatus = "pendiente" | "ganador" | "perdedor";

export interface PickSelection {
  kind: "pick";
  boletas: { label: string; numbers: number[]; addOns: string[] }[];
}

export interface QuinielaSelection {
  kind: "quiniela";
  picks: Record<number, ("L" | "E" | "V")[]>;
  revancha: boolean;
  revanchaPicks?: Record<number, ("L" | "E" | "V")[]>;
}

export interface TicketPurchaseItem {
  ticketNumber: string;
  serie: string;
  fractions: number;
  zodiacSign?: number;
}

export interface TicketSelection {
  kind: "ticket";
  items: TicketPurchaseItem[];
}

export type Selection = PickSelection | QuinielaSelection | TicketSelection;

export interface Ticket {
  id: string;
  code: string;
  userId: string;
  gameSlug: string;
  drawId: string;
  drawNumber: number;
  celebrationDate: string;
  purchaseDate: string;
  family: GameFamily;
  selection: Selection;
  price: number;
  status: TicketStatus;
  prize?: number;
}
