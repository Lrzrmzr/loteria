"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FAMILY_LABELS } from "@/lib/mock/games";
import type { Game } from "@/lib/mock/types";

export type FamilyValue = Game["family"] | "todos";

const OPTIONS: { value: FamilyValue; label: string }[] = [
  { value: "todos", label: "Todos" },
  { value: "pick", label: FAMILY_LABELS.pick },
  { value: "quiniela", label: FAMILY_LABELS.quiniela },
  { value: "ticket", label: FAMILY_LABELS.ticket },
];

export function FamilyFilter({ value, onChange }: { value: FamilyValue; onChange: (v: FamilyValue) => void }) {
  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as FamilyValue)}>
      <TabsList>
        {OPTIONS.map((o) => (
          <TabsTrigger key={o.value} value={o.value}>
            {o.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
