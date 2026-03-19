"use client";

import { useEffect, useState, useCallback } from "react";
import { generatePersonalizedMotivation, GenerateMotivationInput } from "@/ai/flows/generate-personalized-motivation";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Loader2, Quote, RefreshCw } from "lucide-react";
import { UserProfile, SavingsGoal } from "@/lib/types";

export function AiMotivation({ user, goals }: { user: UserProfile, goals: SavingsGoal[] }) {
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState(true);

  const fetchMotivation = useCallback(async () => {
    setLoading(true);
    try {
      const rdf = goals.find(g => g.isRainyDayFund);
      const input: GenerateMotivationInput = {
        username: user.displayName || "Friend",
        totalSavingsAmount: user.totalSavings,
        currentStreak: user.currentStreak,
        completedGoalsCount: user.completedGoalsCount,
        rainyDayFundTargetAmount: user.rainyDayFundTargetAmount,
        rainyDayFundCurrentAmount: rdf?.currentAmount || 0,
        activeGoals: goals.filter(g => !g.isRainyDayFund).map(g => ({
          name: g.name,
          currentAmount: g.currentAmount,
          targetAmount: g.targetAmount
        }))
      };
      const result = await generatePersonalizedMotivation(input);
      setMessage(result.message);
    } catch (error) {
      setMessage("Keep going! Every bit you save brings you closer to what matters.");
    } finally {
      setLoading(false);
    }
  }, [user, goals]);

  useEffect(() => {
    if (user && goals.length > 0) {
      fetchMotivation();
    }
  }, [user, goals, fetchMotivation]);

  return (
    <Card className="border border-border bg-card rounded-[3rem] overflow-hidden group card-shadow glow-gold hover:scale-[1.01] transition-all relative">
      <CardContent className="p-10 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-[1rem] bg-gold/10 text-gold flex items-center justify-center">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div className="space-y-0">
              <h4 className="text-[9px] font-black uppercase tracking-[0.3em] text-foreground">Savings Coach</h4>
              <p className="text-[8px] font-bold uppercase tracking-widest text-gold opacity-80">AI Insight</p>
            </div>
          </div>
          <Quote className="h-5 w-5 text-gold opacity-20" />
        </div>
        
        {loading ? (
          <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-muted-foreground italic py-6">
            <Loader2 className="h-4 w-4 animate-spin text-gold" />
            Generating wisdom...
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-base leading-relaxed text-foreground/80 font-medium italic">
              "{message}"
            </p>
            <button 
              onClick={fetchMotivation}
              className="flex items-center gap-2 text-[9px] font-black text-gold hover:text-primary uppercase tracking-widest transition-all group"
            >
              <RefreshCw className="h-3.5 w-3.5 transition-transform group-hover:rotate-180 duration-500" />
              New Tip
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
