import { create } from "zustand";
import { persist } from "zustand/middleware";
import { fakeApi, DEMO_EMAIL, DEMO_PASSWORD } from "@/lib/mock/api";
import { ensureUserSeed } from "@/lib/mock/seed";
import type { User } from "@/lib/mock/types";

interface RegisterInput {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

interface AuthState {
  user: User | null;
  hydrated: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginAsDemo: () => Promise<void>;
  register: (data: RegisterInput) => Promise<void>;
  logout: () => void;
  updateUser: (patch: Partial<Pick<User, "fullName" | "phone">>) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      hydrated: false,

      async login(email, password) {
        const user = await fakeApi.login(email, password);
        set({ user });
        ensureUserSeed(user);
      },

      async loginAsDemo() {
        await get().login(DEMO_EMAIL, DEMO_PASSWORD);
      },

      async register(data) {
        const user = await fakeApi.register(data);
        set({ user });
        ensureUserSeed(user);
      },

      logout() {
        set({ user: null });
      },

      updateUser(patch) {
        set((s) => (s.user ? { user: { ...s.user, ...patch } } : s));
      },
    }),
    {
      name: "azaria:auth",
      onRehydrateStorage: () => (state) => {
        if (state) state.hydrated = true;
      },
    },
  ),
);
