
"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/navigation";
import { BadgeType, BADGE_DETAILS, UserProfile } from "@/lib/types";
import { useUser, useFirestore } from "@/firebase";
import { initializeUser } from "@/lib/db";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Sparkles, Flame, Target, ShieldCheck, Shield, Lock, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, any> = {
  Sparkles,
  Flame,
  Trophy,
  Target,
  ShieldCheck,
  Shield
};

export default function RewardsPage() {
  const { user: authUser } = useUser();
  const db = useFirestore();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      if (authUser) {
        const u = await initializeUser(db, authUser.uid, authUser.email, authUser.displayName);
        setUser(u);
      }
      setLoading(false);
    }
    fetchData();
  }, [authUser, db]);

  const allBadges = Object.keys(BADGE_DETAILS) as BadgeType[];

  return (
    <main className="min-h-screen bg-background pt-32 pb-40 px-6">
      <Navigation />
      <div className="max-w-6xl mx-auto space-y-20">
        <header className="space-y-4">
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Achievements</p>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-foreground font-headline leading-none">Your Rewards</h1>
          <p className="text-muted-foreground text-xl font-medium max-w-xl leading-relaxed">
            Every badge represents a step toward a more secure future. Keep saving to unlock them all.
          </p>
        </header>

        {loading ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-64 bg-muted rounded-[2.5rem] animate-pulse" />)}
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {allBadges.map((badgeKey) => {
              const detail = BADGE_DETAILS[badgeKey];
              const isUnlocked = user?.badges.includes(badgeKey);
              const Icon = ICON_MAP[detail.icon] || Trophy;

              return (
                <Card 
                  key={badgeKey} 
                  className={cn(
                    "border border-border rounded-[2.5rem] overflow-hidden transition-all duration-500 card-shadow group",
                    isUnlocked ? "bg-card glow-gold" : "bg-muted/10 opacity-60 grayscale hover:grayscale-0"
                  )}
                >
                  <CardContent className="p-10 flex flex-col items-center text-center space-y-8">
                    <div className={cn(
                      "h-24 w-24 rounded-full flex items-center justify-center relative transition-transform duration-500 group-hover:scale-110",
                      isUnlocked ? "bg-gold/10 text-gold shadow-lg shadow-gold/10" : "bg-muted text-muted-foreground"
                    )}>
                      <Icon className="h-10 w-10" />
                      {isUnlocked && (
                        <div className="absolute -top-1 -right-1 bg-primary text-white p-1 rounded-full shadow-sm">
                          <CheckCircle2 className="h-5 w-5" />
                        </div>
                      )}
                      {!isUnlocked && (
                        <div className="absolute -top-1 -right-1 bg-muted-foreground/20 text-muted-foreground p-1 rounded-full">
                          <Lock className="h-5 w-5" />
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-black tracking-tight text-foreground font-headline">{detail.label}</h3>
                      <p className="text-sm text-muted-foreground font-medium px-4">{detail.description}</p>
                    </div>

                    <div className={cn(
                      "text-[10px] font-black uppercase tracking-widest px-6 py-2 rounded-full",
                      isUnlocked ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                    )}>
                      {isUnlocked ? "Achieved" : "Locked"}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
