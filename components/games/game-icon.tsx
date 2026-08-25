import {
  Sparkles, Clover, Zap, Flame, Cat, Goal, Trophy, Ticket,
  Gem, Crown, Award, Star, Mountain, Moon, Orbit, type LucideProps,
} from "lucide-react";

const ICONS = {
  Sparkles, Clover, Zap, Flame, Cat, Goal, Trophy, Ticket,
  Gem, Crown, Award, Star, Mountain, Moon, Orbit,
} as const;

export type GameIconName = keyof typeof ICONS;

export function GameIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = ICONS[name as GameIconName] ?? Sparkles;
  return <Icon {...props} />;
}
