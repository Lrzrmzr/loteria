import type { Game, Ticket } from "./types";
import { formatCurrency, formatDateTime } from "@/lib/format";

function describeSelection(ticket: Ticket): string[] {
  const lines: string[] = [];
  const selection = ticket.selection;

  if (selection.kind === "pick") {
    selection.boletas.forEach((b) => {
      const extra = b.addOns.length ? ` (+ ${b.addOns.join(", ")})` : "";
      lines.push(`Boleta ${b.label}: ${b.numbers.join(", ")}${extra}`);
    });
  } else if (selection.kind === "quiniela") {
    const entries = Object.entries(selection.picks).map(([num, letters]) => `${num}:${letters.join("/")}`);
    lines.push(`Pronóstico: ${entries.join("  ")}`);
    if (selection.revancha && selection.revanchaPicks) {
      const rEntries = Object.entries(selection.revanchaPicks).map(([num, letters]) => `${num}:${letters.join("/")}`);
      lines.push(`Revancha: ${rEntries.join("  ")}`);
    }
  } else {
    selection.items.forEach((item) => {
      lines.push(`Billete ${item.ticketNumber} · Serie ${item.serie} · ${item.fractions} cachitos`);
    });
  }

  return lines;
}

export async function downloadReceipt(ticket: Ticket, game: Game) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: [80, 160] });

  let y = 12;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Azaria", 40, y, { align: "center" });
  y += 6;

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text("Comprobante de compra (simulado)", 40, y, { align: "center" });
  y += 8;

  doc.setDrawColor(210);
  doc.line(6, y, 74, y);
  y += 6;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(game.name, 6, y);
  y += 5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(`Sorteo ${ticket.drawNumber}`, 6, y);
  y += 5;
  doc.text(`Fecha del sorteo: ${formatDateTime(ticket.celebrationDate)}`, 6, y);
  y += 5;
  doc.text(`Fecha de compra: ${formatDateTime(ticket.purchaseDate)}`, 6, y);
  y += 7;

  doc.setDrawColor(230);
  doc.line(6, y, 74, y);
  y += 6;

  for (const line of describeSelection(ticket)) {
    const wrapped = doc.splitTextToSize(line, 68) as string[];
    doc.text(wrapped, 6, y);
    y += 5 * wrapped.length;
  }

  y += 2;
  doc.setDrawColor(230);
  doc.line(6, y, 74, y);
  y += 6;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(`Total: ${formatCurrency(ticket.price)}`, 6, y);
  y += 9;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text(`Folio: ${ticket.code}`, 6, y);
  y += 8;

  doc.setFontSize(7);
  doc.text("Documento generado con fines de demostración. No representa un premio ni una transacción real.", 6, y, {
    maxWidth: 68,
  });

  doc.save(`azaria-${ticket.code}.pdf`);
}
