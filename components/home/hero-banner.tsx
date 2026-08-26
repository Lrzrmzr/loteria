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

const BALLS = [
  { num: "07", x: "63%", y: "12%",  size: 52, color: "#7c5cff", anim: "animate-azaria-float",      delay: "0s" },
  { num: "33", x: "80%", y: "48%",  size: 68, color: "#12b8b0", anim: "animate-azaria-float-alt",  delay: "1.2s" },
  { num: "12", x: "72%", y: "74%",  size: 44, color: "#ff6552", anim: "animate-azaria-float-slow", delay: "0.6s" },
  { num: "45", x: "90%", y: "18%",  size: 56, color: "#5b3df6", anim: "animate-azaria-float-alt",  delay: "2s" },
  { num: "21", x: "58%", y: "60%",  size: 38, color: "#22d6cc", anim: "animate-azaria-float",      delay: "3.2s" },
  { num: "18", x: "88%", y: "78%",  size: 46, color: "#ff6552", anim: "animate-azaria-float-slow", delay: "1.8s" },
];

export function HeroBanner() {
  const user = useAuthStore((s) => s.user);

  return (
    <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a0a4f] via-[#2a1b7a] to-[#0b1a2e] px-6 py-12 text-white sm:px-10 sm:py-16 md:min-h-64">
      {/* Capas de profundidad */}
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 10% 15%, rgba(124,92,255,0.35), transparent 45%), radial-gradient(circle at 90% 5%, rgba(18,184,176,0.30), transparent 40%)",
        }}
      />

      {/* Anillo giratorio decorativo */}
      <div
        className="animate-azaria-spin-slow pointer-events-none absolute -right-24 -top-24 size-80 rounded-full border border-white/5 opacity-60 md:block"
        style={{ boxShadow: "0 0 60px rgba(124,92,255,0.12)" }}
      />
      <div
        className="animate-azaria-spin-slow pointer-events-none absolute -bottom-32 -right-10 size-56 rounded-full border border-white/5 opacity-40 hidden md:block"
        style={{ animationDirection: "reverse" }}
      />

      {/* Bolas de lotería flotantes — sólo en pantallas medianas+ */}
      <div className="pointer-events-none hidden md:block">
        {BALLS.map((ball) => (
          <div
            key={ball.num}
            className={`${ball.anim} absolute flex items-center justify-center rounded-full font-mono font-bold text-white shadow-lg`}
            style={{
              left: ball.x,
              top: ball.y,
              width: ball.size,
              height: ball.size,
              fontSize: ball.size * 0.3,
              animationDelay: ball.delay,
              background: `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.25), ${ball.color}cc)`,
              border: "1.5px solid rgba(255,255,255,0.25)",
              boxShadow: `0 4px 20px ${ball.color}55, inset 0 1px 1px rgba(255,255,255,0.25)`,
              backdropFilter: "blur(2px)",
            }}
          >
            {ball.num}
          </div>
        ))}
      </div>

      {/* Contenido principal */}
      <div className="relative flex max-w-2xl flex-col gap-4">
        <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide uppercase backdrop-blur-sm border border-white/10">
          Sorteos electrónicos
        </span>
        <h1 className="font-heading text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl">
          Elige tu juego, arma tu boleto y{" "}
          <span className="bg-gradient-to-r from-[#22d6cc] to-[#7c5cff] bg-clip-text text-transparent">
            sigue tus resultados
          </span>{" "}
          en tiempo real.
        </h1>
        <p className="text-sm text-white/75 sm:text-base">
          Azaria es una plataforma 100% simulada: cada compra, sorteo y premio ocurre localmente en tu navegador.
        </p>
        <div className="mt-2 flex flex-wrap gap-3">
          <Button
            size="lg"
            render={<Link href="/juegos" />}
            nativeButton={false}
            className="bg-white text-[#2a1b7a] font-semibold hover:bg-white/90 shadow-lg shadow-black/20"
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
              className="border-white/30 bg-white/5 text-white hover:bg-white/15 backdrop-blur-sm"
            >
              Crear cuenta gratis
            </Button>
          )}
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-xs text-white/60">
          {HIGHLIGHTS.map((h) => (
            <span key={h.label} className="flex items-center gap-1.5">
              <h.icon className="size-3.5 text-[#22d6cc]" />
              {h.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
