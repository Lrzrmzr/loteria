"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, Sparkles, Trophy, Gamepad2, Ticket } from "lucide-react";
import { Logo } from "./logo";
import { WalletChip } from "./wallet-chip";
import { UserMenu } from "./user-menu";
import { ThemeToggle } from "./theme-toggle";
import { useAuthStore } from "@/stores/auth-store";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Inicio", icon: Sparkles },
  { href: "/juegos", label: "Juegos", icon: Gamepad2 },
  { href: "/resultados", label: "Resultados", icon: Trophy },
  { href: "/mis-boletos", label: "Mis boletos", icon: Ticket },
];

export function SiteHeader() {
  const user = useAuthStore((s) => s.user);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-sm">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-6">
          <Logo />
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                  pathname === link.href && "bg-secondary text-secondary-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <div className="hidden sm:block">
                <WalletChip />
              </div>
              <UserMenu />
            </>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="ghost" render={<Link href="/login" />} nativeButton={false}>
                Iniciar sesión
              </Button>
              <Button render={<Link href="/registro" />} nativeButton={false}>Crear cuenta</Button>
            </div>
          )}

          <ThemeToggle />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="ghost" size="icon" className="md:hidden" />}>
              <Menu />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Azaria</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {NAV_LINKS.map((link) => (
                  <SheetClose key={link.href} render={<Link href={link.href} />}>
                    <span
                      className={cn(
                        "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-muted",
                        pathname === link.href && "bg-secondary text-secondary-foreground",
                      )}
                    >
                      <link.icon className="size-4" />
                      {link.label}
                    </span>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-2 border-t border-border p-4">
                {user ? (
                  <>
                    <div className="mb-1">
                      <WalletChip />
                    </div>
                    <SheetClose render={<Link href="/perfil" />}>
                      <Button variant="outline" className="w-full justify-start">
                        Mi perfil
                      </Button>
                    </SheetClose>
                  </>
                ) : (
                  <>
                    <SheetClose render={<Link href="/login" />}>
                      <Button variant="outline" className="w-full">
                        Iniciar sesión
                      </Button>
                    </SheetClose>
                    <SheetClose render={<Link href="/registro" />}>
                      <Button className="w-full">Crear cuenta</Button>
                    </SheetClose>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
