import type { Metadata } from "next";
import { HeroBanner } from "@/components/home/hero-banner";
import { WinnersTicker } from "@/components/home/winners-ticker";
import { ResultsFeed } from "@/components/home/results-feed";
import { DashboardContent } from "@/components/home/dashboard-content";

export const metadata: Metadata = {
  title: "Azaria | Sorteos Electrónicos",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-8">
      <HeroBanner />
      <WinnersTicker />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        <DashboardContent />
        <div className="lg:sticky lg:top-20 lg:self-start">
          <ResultsFeed />
        </div>
      </div>
    </div>
  );
}
