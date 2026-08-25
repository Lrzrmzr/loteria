import Link from "next/link";
import { Logo } from "./logo";

const LEGAL_LINKS = [
  { href: "/terminos", label: "Términos y condiciones" },
  { href: "/privacidad", label: "Aviso de privacidad" },
  { href: "/juego-responsable", label: "Juego responsable" },
];

const HELP_LINKS = [
  { href: "/como-jugar", label: "Cómo jugar" },
  { href: "/faq", label: "Preguntas frecuentes" },
  { href: "/contacto", label: "Contacto" },
  { href: "/validar-ganador", label: "Validar boleto" },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-card pb-16 md:pb-0">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div className="flex flex-col gap-3">
          <Logo />
          <p className="max-w-xs text-sm text-muted-foreground">
            Azaria es una plataforma de sorteos electrónicos construida como proyecto de portafolio. Todos los
            juegos, nombres y resultados son ficticios y no representan ningún producto real.
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Ayuda</span>
          {HELP_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-foreground">Legal</span>
          {LEGAL_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-foreground">
              {l.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Azaria — Proyecto de demostración. Ningún juego involucra dinero real.
      </div>
    </footer>
  );
}
