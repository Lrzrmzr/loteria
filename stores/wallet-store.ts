import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WalletTx } from "@/lib/mock/types";

export interface WalletSlice {
  saldo: number;
  transacciones: WalletTx[];
}

// Referencia estable: nunca crear un literal nuevo en un selector de zustand,
// o useSyncExternalStore entra en bucle de renders (getSnapshot inestable).
export const emptyWallet: WalletSlice = { saldo: 0, transacciones: [] };

interface WalletState {
  wallets: Record<string, WalletSlice>;
  getWallet: (userId: string) => WalletSlice;
  initWallet: (userId: string, saldo: number, initialTx?: WalletTx[]) => void;
  recharge: (userId: string, amount: number) => Promise<void>;
  pay: (userId: string, amount: number, description: string) => Promise<boolean>;
}

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      wallets: {},

      getWallet(userId) {
        return get().wallets[userId] ?? emptyWallet;
      },

      initWallet(userId, saldo, initialTx = []) {
        set((s) => {
          if (s.wallets[userId]) return s;
          return { wallets: { ...s.wallets, [userId]: { saldo, transacciones: initialTx } } };
        });
      },

      async recharge(userId, amount) {
        await new Promise((resolve) => setTimeout(resolve, 700));
        set((s) => {
          const wallet = s.wallets[userId] ?? emptyWallet;
          const tx: WalletTx = {
            id: `tx-${Date.now()}`,
            type: "recarga",
            amount,
            date: new Date().toISOString(),
            description: "Recarga de monedero",
          };
          return {
            wallets: {
              ...s.wallets,
              [userId]: { saldo: wallet.saldo + amount, transacciones: [tx, ...wallet.transacciones] },
            },
          };
        });
      },

      async pay(userId, amount, description) {
        await new Promise((resolve) => setTimeout(resolve, 700));
        const wallet = get().wallets[userId] ?? emptyWallet;
        if (wallet.saldo < amount) return false;
        const tx: WalletTx = {
          id: `tx-${Date.now()}`,
          type: "compra",
          amount: -amount,
          date: new Date().toISOString(),
          description,
        };
        set((s) => ({
          wallets: {
            ...s.wallets,
            [userId]: { saldo: wallet.saldo - amount, transacciones: [tx, ...wallet.transacciones] },
          },
        }));
        return true;
      },
    }),
    { name: "azaria:wallet" },
  ),
);
