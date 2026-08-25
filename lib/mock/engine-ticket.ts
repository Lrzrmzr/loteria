import type { TicketConfig, TicketPurchaseItem } from "./types";

export function generateTicketNumber(digits: number): string {
  let out = "";
  for (let i = 0; i < digits; i++) out += Math.floor(Math.random() * 10);
  return out;
}

export function generateSerie(): string {
  const letter = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  const num = Math.floor(Math.random() * 900 + 100);
  return `${letter}${num}`;
}

export interface TicketLookupResult {
  ticketNumber: string;
  serie: string;
  availableFractions: number;
  zodiacSign?: number;
}

/** Simula la búsqueda de un billete en el "inventario": siempre hay disponibilidad. */
export function lookupTicket(number: string, config: TicketConfig): TicketLookupResult {
  const padded = number.padStart(config.digits, "0").slice(0, config.digits);
  const availableFractions = Math.max(4, Math.floor(Math.random() * config.fractionsPerTicket));
  return {
    ticketNumber: padded,
    serie: generateSerie(),
    availableFractions,
    zodiacSign: config.hasZodiacSign ? Math.floor(Math.random() * 12) + 1 : undefined,
  };
}

export function randomTicket(config: TicketConfig): TicketLookupResult {
  return lookupTicket(generateTicketNumber(config.digits), config);
}

export function calculateItemPrice(item: TicketPurchaseItem, basePrice: number): number {
  return item.fractions * basePrice;
}

export function calculateTotalPrice(items: TicketPurchaseItem[], basePrice: number): number {
  return items.reduce((sum, item) => sum + calculateItemPrice(item, basePrice), 0);
}
