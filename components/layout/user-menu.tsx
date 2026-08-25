"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, User, Wallet, Ticket, ShieldCheck, HelpCircle, Mail } from "lucide-react";
import { useAuthStore } from "@/stores/auth-store";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function UserMenu() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const router = useRouter();

  if (!user) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center outline-none">
        <Avatar>
          <AvatarFallback>{initials(user.fullName)}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel className="flex flex-col gap-0.5 px-2 py-1.5">
          <span className="text-sm font-medium text-foreground">{user.fullName}</span>
          <span className="text-xs font-normal text-muted-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/perfil" />}>
          <User /> Mi perfil
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/monedero" />}>
          <Wallet /> Monedero
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/mis-boletos" />}>
          <Ticket /> Mis boletos
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/validar-ganador" />}>
          <ShieldCheck /> Validar boleto
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href="/como-jugar" />}>
          <HelpCircle /> Cómo jugar
        </DropdownMenuItem>
        <DropdownMenuItem render={<Link href="/contacto" />}>
          <Mail /> Contacto
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={() => {
            logout();
            router.push("/");
          }}
        >
          <LogOut /> Cerrar sesión
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
