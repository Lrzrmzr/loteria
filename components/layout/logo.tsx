import Link from "next/link";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-1.5 font-heading font-semibold tracking-tight", className)}>
      <span className="flex size-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-indigo to-brand-teal text-white">
        <Sparkles className="size-4" />
      </span>
      <span className="text-lg">Azaria</span>
    </Link>
  );
}
