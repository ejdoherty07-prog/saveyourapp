
"use client";

import { Navigation } from "@/components/navigation";
import { DashboardOverview } from "@/components/dashboard-overview";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background md:pt-16">
      <Navigation />
      <DashboardOverview />
    </main>
  );
}
