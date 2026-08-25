import type { PickConfig } from "./types";

/** C(n, k) — número de combinaciones posibles al elegir k de n. */
export function combinations(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  const kk = Math.min(k, n - k);
  let result = 1;
  for (let i = 0; i < kk; i++) {
    result = (result * (n - i)) / (i + 1);
  }
  return Math.round(result);
}

export function randomNumbers(count: number, max: number): number[] {
  const pool = Array.from({ length: max }, (_, i) => i + 1);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count).sort((a, b) => a - b);
}

export interface PickBoleta {
  label: string;
  numbers: number[];
  addOns: string[];
}

export function calculateBoletaPrice(boleta: PickBoleta, config: PickConfig, basePrice: number): number {
  if (boleta.numbers.length < config.picks) return 0;
  const combos = combinations(boleta.numbers.length, config.picks);
  const addOnIncrement = (config.addOns ?? [])
    .filter((a) => boleta.addOns.includes(a.key))
    .reduce((sum, a) => sum + a.priceIncrement, 0);
  return combos * (basePrice + addOnIncrement);
}

export function calculateTotalPrice(boletas: PickBoleta[], config: PickConfig, basePrice: number, drawCount: number): number {
  const perDraw = boletas.reduce((sum, b) => sum + calculateBoletaPrice(b, config, basePrice), 0);
  return perDraw * Math.max(drawCount, 1);
}

export function isValidBoleta(boleta: PickBoleta, config: PickConfig): boolean {
  return boleta.numbers.length >= config.picks && boleta.numbers.length <= (config.pickOptions ? Math.max(...config.pickOptions) : config.picks);
}

export function emptyBoleta(label: string): PickBoleta {
  return { label, numbers: [], addOns: [] };
}
