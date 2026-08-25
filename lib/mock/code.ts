export function generateTicketCode(): string {
  return `AZR-${Math.random().toString(36).slice(2, 8).toUpperCase()}-${Math.floor(Math.random() * 9000 + 1000)}`;
}
