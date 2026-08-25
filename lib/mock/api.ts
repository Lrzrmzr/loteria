import { GAME_CATALOG } from "./games";
import { generateUpcomingDraws, findDraw } from "./draws";
import { generatePastResults, findResult, generateWinners } from "./results";
import type { Result, User } from "./types";

const delay = <T>(value: T, ms?: number) =>
  new Promise<T>((resolve) => setTimeout(() => resolve(value), ms ?? 300 + Math.random() * 400));

const USERS_KEY = "azaria:users";

export const DEMO_EMAIL = "demo@azaria.mx";
export const DEMO_PASSWORD = "Demo1234!";

function loadUsers(): User[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) ?? "[]") as User[];
  } catch {
    return [];
  }
}

function saveUsers(users: User[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function ensureDemoUser(): User {
  const users = loadUsers();
  const existing = users.find((u) => u.email === DEMO_EMAIL);
  if (existing) return existing;

  const demo: User = {
    id: "demo-user",
    fullName: "Jugador Demo",
    email: DEMO_EMAIL,
    phone: "5512345678",
    password: DEMO_PASSWORD,
    createdAt: new Date().toISOString(),
  };
  saveUsers([...users, demo]);
  return demo;
}

function deriveNameFromEmail(email: string): string {
  const local = email.split("@")[0]?.replace(/[._-]+/g, " ").trim();
  if (!local) return "Jugador Invitado";
  return local
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0].toUpperCase() + p.slice(1))
    .join(" ");
}

export const fakeApi = {
  /**
   * Es una demo sin backend: cualquier correo/contraseña es válido.
   * Si el correo ya existe se reutiliza esa cuenta (y su historial); si no,
   * se crea una cuenta ligera al vuelo para que el login nunca falle.
   */
  async login(email: string, password: string): Promise<User> {
    ensureDemoUser();
    const trimmedEmail = email.trim() || `invitado-${Date.now()}@azaria.mx`;
    const users = loadUsers();
    const existing = users.find((u) => u.email.toLowerCase() === trimmedEmail.toLowerCase());
    await delay(null, 250);
    if (existing) return existing;

    const guest: User = {
      id: `user-${Date.now()}`,
      fullName: deriveNameFromEmail(trimmedEmail),
      email: trimmedEmail,
      phone: "",
      password,
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, guest]);
    return guest;
  },

  async register(data: { fullName: string; email: string; phone: string; password: string }): Promise<User> {
    const users = loadUsers();
    await delay(null, 600);
    if (users.some((u) => u.email.toLowerCase() === data.email.trim().toLowerCase())) {
      throw new Error("Ya existe una cuenta registrada con ese correo.");
    }
    const user: User = {
      id: `user-${Date.now()}`,
      fullName: data.fullName.trim(),
      email: data.email.trim(),
      phone: data.phone.trim(),
      password: data.password,
      createdAt: new Date().toISOString(),
    };
    saveUsers([...users, user]);
    return user;
  },

  async requestPasswordReset(): Promise<void> {
    await delay(null, 500);
  },

  async updateProfile(userId: string, patch: Partial<Pick<User, "fullName" | "phone">>): Promise<User> {
    const users = loadUsers();
    const idx = users.findIndex((u) => u.id === userId);
    await delay(null, 400);
    if (idx === -1) throw new Error("Usuario no encontrado.");
    users[idx] = { ...users[idx], ...patch };
    saveUsers(users);
    return users[idx];
  },

  async changePassword(userId: string, currentPassword: string, newPassword: string): Promise<void> {
    const users = loadUsers();
    const idx = users.findIndex((u) => u.id === userId);
    await delay(null, 500);
    if (idx === -1) throw new Error("Usuario no encontrado.");
    if (users[idx].password !== currentPassword) throw new Error("La contraseña actual no es correcta.");
    users[idx] = { ...users[idx], password: newPassword };
    saveUsers(users);
  },

  async getUpcomingDraws(gameSlug: string) {
    return delay(generateUpcomingDraws(gameSlug), 350);
  },

  async getDraw(gameSlug: string, drawId: string) {
    await delay(null, 300);
    const draw = findDraw(gameSlug, drawId);
    if (!draw) throw new Error("El sorteo ya no está disponible.");
    return draw;
  },

  async getPastResults(gameSlug: string) {
    return delay(generatePastResults(gameSlug), 350);
  },

  async getResult(gameSlug: string, drawNumber: number) {
    await delay(null, 300);
    const result = findResult(gameSlug, drawNumber);
    if (!result) throw new Error("Resultado no encontrado.");
    return result;
  },

  async getWinners() {
    return delay(generateWinners(), 250);
  },

  async getRecentResultsFeed(): Promise<Result[]> {
    const feed = GAME_CATALOG.map((g) => generatePastResults(g.slug, 1)[0]).filter(Boolean) as Result[];
    return delay(
      feed.sort((a, b) => new Date(b.celebrationDate).getTime() - new Date(a.celebrationDate).getTime()),
      350,
    );
  },
};
