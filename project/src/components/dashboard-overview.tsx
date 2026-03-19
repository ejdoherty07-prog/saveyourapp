"use client";

import { useEffect, useState } from "react";
import { UserProfile, SavingsGoal, Transaction, BADGE_DETAILS, BadgeType } from "@/lib/types";
import { getGoals, initializeUser, getTransactions } from "@/lib/db";
import { useUser, useFirestore } from "@/firebase";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Flame, 
  Trophy, 
  Target, 
  TrendingUp, 
  Sparkles, 
  ChevronRight, 
  ShieldCheck, 
  Compass,
  AreaChart as AreaChartIcon,
  CheckCircle2
} from "lucide-react";
import { AiMotivation } from "./ai-motivation";
import { AddContributionDialog } from "./add-contribution-dialog";
import Link from "next/link";
import { 
  Area, 
  AreaChart, 
  ResponsiveContainer, 
  Tooltip, 
} from "recharts";

export function DashboardOverview() {
  const { user: authUser } = useUser();
  const db = useFirestore();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    if (authUser) {
      const u = await initializeUser(db, authUser.uid, authUser.email, authUser.displayName);
      const g = await getGoals(db, authUser.uid);
      const t = await getTransactions(db, authUser.uid);
      setUser(u);
      setGoals(g);
      setTransactions(t);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [authUser, db]);

  if (loading || !user) {
    return (
      <div className="p-8 md:p-32 max-w-7xl mx-auto space-y-24">
        <div className="space-y-6">
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-16 w-1/2 rounded-2xl" />
        </div>
        <div className="grid gap-10 lg:grid-cols-12">
          <Skeleton className="lg:col-span-8 h-[400px] rounded-[3.5rem]" />
          <div className="lg:col-span-4 space-y-10">
            <Skeleton className="h-48 rounded-[3rem]" />
            <Skeleton className="h-48 rounded-[3rem]" />
          </div>
        </div>
      </div>
    );
  }

  // Calculate CUMULATIVE chart data for "Momentum"
  const recentTransactions = [...transactions].slice(0, 7).reverse();
  let runningTotal = user.totalSavings - recentTransactions.reduce((acc, t) => acc + t.amount, 0);
  
  const chartData = recentTransactions.map(t => {
    runningTotal += t.amount;
    return {
      date: new Date(t.transactionDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      amount: runningTotal,
    };
  });

  const rdfGoal = goals.find(g => g.isRainyDayFund);
  const otherGoals = goals.filter(g => !g.isRainyDayFund);
  const rdfProgress = rdfGoal ? Math.min((rdfGoal.currentAmount / rdfGoal.targetAmount) * 100, 100) : 0;
  const badgeCount = user.badges.length;
  const totalPossibleBadges = Object.keys(BADGE_DETAILS).length;
  const badgeProgress = (badgeCount / totalPossibleBadges) * 100;

  return (
    <div className="p-8 md:p-32 max-w-7xl mx-auto space-y-24 pb-64 animate-in fade-in duration-700">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="h-1.5 w-12 bg-primary rounded-full shadow-sm" />
            <p className="text-[11px] font-black text-primary uppercase tracking-[0.5em]">Overview</p>
          </div>
          <h1 className="text-5xl md:text-8xl font-extrabold tracking-tighter text-foreground font-headline leading-none">
            Hi, {user.displayName?.split(' ')[0] || 'there'}!
          </h1>
        </div>
        <AddContributionDialog uid={user.uid} goals={goals} onRefresh={fetchData} />
      </header>

      {/* Main Stats Row */}
      <div className="grid gap-10 lg:grid-cols-12 items-stretch">
        <Card className="lg:col-span-8 border-none bg-muted rounded-[3.5rem] overflow-hidden relative p-12 md:p-16 group card-shadow glow-primary">
          <div className="relative z-10 space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2 bg-white/80 w-fit px-4 py-2 rounded-full border border-border/50 shadow-sm">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary">Total Growth</p>
                </div>
                <h2 className="text-7xl md:text-8xl font-black tracking-tighter text-foreground font-headline leading-none">
                  ${user.totalSavings.toLocaleString()}
                </h2>
              </div>
              
              {chartData.length > 0 && (
                <div className="w-full md:w-72 h-40 bg-white/40 rounded-[2.5rem] p-6 border border-white/50 backdrop-blur-sm">
                   <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-1">
                     <AreaChartIcon className="h-3 w-3" /> Cumulative Progress
                   </p>
                   <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <Tooltip 
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-white p-3 border border-border rounded-xl shadow-2xl text-[12px] font-black font-headline">
                                ${payload[0].value.toLocaleString()}
                              </div>
                            );
                          }
                          return null;
                        }} 
                      />
                      <Area type="monotone" dataKey="amount" stroke="hsl(var(--primary))" strokeWidth={4} fillOpacity={1} fill="url(#colorAmount)" />
                    </AreaChart>
                   </ResponsiveContainer>
                </div>
              )}
            </div>
            
            <div className="flex flex-wrap gap-12 pt-4">
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">Current Streak</p>
                <div className="flex items-center gap-3">
                  <Flame className="h-6 w-6 text-primary" />
                  <p className="text-3xl font-black font-headline text-foreground">{user.currentStreak} Days</p>
                </div>
              </div>
              <div className="h-16 w-[1px] bg-border hidden md:block" />
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">Best Record</p>
                <div className="flex items-center gap-3">
                  <Sparkles className="h-6 w-6 text-gold" />
                  <p className="text-3xl font-black font-headline text-foreground">{user.longestStreak} Days</p>
                </div>
              </div>
              <div className="h-16 w-[1px] bg-border hidden md:block" />
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">Your Visions</p>
                <div className="flex items-center gap-3">
                  <Target className="h-6 w-6 text-primary" />
                  <p className="text-3xl font-black font-headline text-foreground">{goals.length} Goals</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-4 flex flex-col gap-10">
          <AiMotivation user={user} goals={goals} />
          
          <Link href="/rewards" className="flex-1">
            <Card className="h-full border border-border bg-card rounded-[3rem] p-10 flex flex-col justify-center gap-8 card-shadow group hover:-translate-y-1 transition-all cursor-pointer">
              <div className="flex items-center gap-5">
                <div className="h-16 w-16 rounded-[1.5rem] bg-gold/5 text-gold flex items-center justify-center group-hover:scale-110 group-hover:bg-gold/10 transition-all duration-500">
                  <Trophy className="h-8 w-8" />
                </div>
                <div className="space-y-0.5">
                  <h3 className="font-black text-foreground text-xl uppercase tracking-tighter">Rewards</h3>
                  <p className="text-[10px] text-muted-foreground font-bold tracking-widest uppercase">{badgeCount} Unlocked</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                  <span>Milestone Rank</span>
                  <span>{Math.round(badgeProgress)}%</span>
                </div>
                <Progress value={badgeProgress} className="h-2.5 bg-muted shadow-inner" />
              </div>
            </Card>
          </Link>
        </div>
      </div>

      {/* Focus Area Row */}
      <div className="grid gap-16 lg:grid-cols-12">
        {/* Rainy Day Fund */}
        <section className="lg:col-span-5 space-y-10">
          <div className="flex items-center justify-between px-2">
            <div className="space-y-0.5">
              <h2 className="text-3xl font-black text-foreground tracking-tighter uppercase font-headline">Safety Net</h2>
              <p className="text-[11px] font-black text-muted-foreground/50 uppercase tracking-[0.4em]">Essential Buffer</p>
            </div>
            <ShieldCheck className="h-10 w-10 text-primary opacity-10" />
          </div>
          
          <Card className="border border-border bg-card rounded-[3.5rem] p-12 space-y-12 card-shadow group relative overflow-hidden">
             <div className="absolute top-0 left-0 w-2 h-full bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.3em]">Saved</p>
                <p className="text-6xl font-black text-foreground font-headline leading-none">${rdfGoal?.currentAmount.toLocaleString()}</p>
              </div>
              <div className="text-right space-y-0.5">
                <p className="text-5xl font-black text-primary font-headline leading-none">{Math.round(rdfProgress)}%</p>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Funded</p>
              </div>
            </div>
            
            <div className="space-y-5">
              <Progress value={rdfProgress} className="h-4 bg-muted shadow-inner" />
              <div className="flex justify-between items-center text-[10px] font-black text-muted-foreground/60 uppercase tracking-widest">
                <span>Target Progress</span>
                <span className="text-foreground font-bold">${rdfGoal?.targetAmount.toLocaleString()}</span>
              </div>
            </div>
          </Card>
        </section>

        {/* Active Visions List */}
        <section className="lg:col-span-7 space-y-10">
          <div className="flex items-center justify-between px-2">
            <div className="space-y-0.5">
              <h2 className="text-3xl font-black text-foreground tracking-tighter uppercase font-headline">Visions</h2>
              <p className="text-[11px] font-black text-muted-foreground/50 uppercase tracking-[0.4em]">Active Goals</p>
            </div>
            <Link href="/goals" className="text-[10px] font-black uppercase tracking-[0.3em] text-primary hover:translate-x-1 transition-all flex items-center gap-2 group">
              VIEW ALL <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="space-y-5">
            {otherGoals.length > 0 ? (
              otherGoals.slice(0, 3).map((goal) => {
                const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
                const isCompleted = progress >= 100;
                return (
                  <Link href="/goals" key={goal.id}>
                    <Card className={`border border-border bg-card rounded-[2.5rem] group hover:bg-muted/30 transition-all p-8 flex items-center gap-8 card-shadow cursor-pointer relative overflow-hidden ${isCompleted ? 'glow-gold border-gold/20' : ''}`}>
                      {isCompleted && (
                        <div className="absolute top-4 right-4 flex items-center gap-2 bg-gold/10 text-gold px-4 py-1.5 rounded-full">
                          <CheckCircle2 className="h-3 w-3" />
                          <span className="text-[9px] font-black uppercase tracking-widest">Completed</span>
                        </div>
                      )}
                      <div className={`h-16 w-16 rounded-[1.2rem] flex items-center justify-center shrink-0 transition-all duration-500 shadow-sm ${isCompleted ? 'bg-gold text-white' : 'bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white'}`}>
                        <Target className="h-8 w-8" />
                      </div>
                      <div className="flex-1 min-w-0 space-y-5">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <h4 className="text-2xl font-black text-foreground truncate font-headline">{goal.name}</h4>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{isCompleted ? 'Vision Realized' : 'In Progress'}</p>
                          </div>
                          <span className={`text-3xl font-black font-headline ${isCompleted ? 'text-gold' : 'text-primary'}`}>{Math.round(progress)}%</span>
                        </div>
                        <Progress value={progress} className={`h-2 shadow-none ${isCompleted ? 'bg-gold/10' : 'bg-muted'}`} />
                      </div>
                    </Card>
                  </Link>
                );
              })
            ) : (
              <div className="py-24 text-center border border-dashed border-border rounded-[3rem] bg-muted/10">
                <Compass className="h-12 w-12 text-muted-foreground/30 mx-auto mb-6" />
                <p className="text-muted-foreground font-black tracking-[0.2em] uppercase text-xs">No active goals yet</p>
                <Link href="/goals">
                  <button className="mt-8 rounded-full h-12 px-8 font-black uppercase tracking-widest text-[10px] border border-border bg-white hover:bg-muted transition-colors">
                    Start a vision
                  </button>
                </Link>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Trophy Case Preview */}
      {user.badges.length > 0 && (
        <section className="space-y-10 animate-in slide-in-from-bottom-8 duration-1000">
          <div className="flex items-center gap-3 px-2">
            <Sparkles className="h-4 w-4 text-gold" />
            <h2 className="text-[11px] font-black text-muted-foreground/50 uppercase tracking-[0.5em]">Trophy Case</h2>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-8 no-scrollbar -mx-4 px-4">
            {user.badges.slice(-6).map((badgeKey) => {
              const detail = BADGE_DETAILS[badgeKey as BadgeType];
              if (!detail) return null;
              return (
                <Link href="/rewards" key={badgeKey}>
                  <div className="shrink-0 flex flex-col items-center gap-6 p-10 rounded-[2.5rem] border border-border bg-card min-w-[220px] group transition-all card-shadow hover:-translate-y-2">
                    <div className="h-24 w-24 rounded-full bg-gold/5 text-gold flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-gold/10 transition-all duration-500">
                      <Trophy className="h-10 w-10" />
                    </div>
                    <div className="text-center space-y-1">
                      <span className="text-[11px] font-black uppercase tracking-widest text-foreground block leading-tight">{detail.label}</span>
                      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-tight opacity-50">{detail.description}</p>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
