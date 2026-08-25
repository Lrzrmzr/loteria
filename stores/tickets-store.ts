import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Ticket } from "@/lib/mock/types";

interface TicketsState {
  ticketsByUser: Record<string, Ticket[]>;
  getTickets: (userId: string) => Ticket[];
  addTicket: (userId: string, ticket: Ticket) => void;
  seedTickets: (userId: string, tickets: Ticket[]) => void;
  findByCode: (code: string) => Ticket | undefined;
}

// Referencia estable: nunca crear un array nuevo en un selector de zustand,
// o useSyncExternalStore entra en bucle de renders (getSnapshot inestable).
export const emptyTickets: Ticket[] = [];

export const useTicketsStore = create<TicketsState>()(
  persist(
    (set, get) => ({
      ticketsByUser: {},

      getTickets(userId) {
        return get().ticketsByUser[userId] ?? emptyTickets;
      },

      addTicket(userId, ticket) {
        set((s) => ({
          ticketsByUser: {
            ...s.ticketsByUser,
            [userId]: [ticket, ...(s.ticketsByUser[userId] ?? [])],
          },
        }));
      },

      seedTickets(userId, tickets) {
        set((s) => {
          if (s.ticketsByUser[userId]?.length) return s;
          return { ticketsByUser: { ...s.ticketsByUser, [userId]: tickets } };
        });
      },

      findByCode(code) {
        const all = Object.values(get().ticketsByUser).flat();
        return all.find((t) => t.code.toLowerCase() === code.trim().toLowerCase());
      },
    }),
    { name: "azaria:tickets" },
  ),
);
