"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck, Wallet, Zap } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { Button } from "@/components/ui/button";

const HIGHLIGHTS = [
  { icon: Zap, label: "15 juegos, 3 mecánicas" },
  { icon: Wallet, label: "Monedero y compra instantánea" },
  { icon: ShieldCheck, label: "Valida tus boletos ganadores" },
];

export function HeroBanner() {
  const user = useAuthStore((s) => s.user);

  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-indigo via-brand-indigo-dark to-black px-6 py-12 text-white sm:px-10 sm:py-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(255,255,255,0.18), transparent 40%), radial-gradient(circle at 85% 0%, rgba(18,184,176,0.35), transparent 45%)",
        }}
      />
      <div className="relative flex max-w-2xl flex-col gap-4">
        <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide uppercase">
          Sorteos electrónicos
        </span>
        <h1 className="font-heading text-3xl font-semibold text-balance sm:text-4xl">
          Elige tu juego, arma tu boleto y sigue tus resultados en tiempo real.
        </h1>
        <p className="text-sm text-white/80 sm:text-base">
          Azaria es una plataforma 100% simulada: cada compra, sorteo y premio ocurre localmente en tu navegador.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button
            size="lg"
            render={<Link href="/juegos" />}
            nativeButton={false}
            className="bg-white text-brand-indigo-dark hover:bg-white/90"
          >
            Ver juegos
            <ArrowRight />
          </Button>
          {!user && (
            <Button
              size="lg"
              variant="outline"
              render={<Link href="/registro" />}
              nativeButton={false}
              className="border-white/40 bg-transparent text-white hover:bg-white/10"
            >
              Crear cuenta gratis
            </Button>
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/70">
          {HIGHLIGHTS.map((h) => (
            <span key={h.label} className="flex items-center gap-1.5">
              <h.icon className="size-3.5" />
              {h.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
