
"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/navigation";
import { Transaction } from "@/lib/types";
import { getTransactions } from "@/lib/db";
import { useUser, useFirestore } from "@/firebase";
import { Card, CardContent } from "@/components/ui/card";
import { History, ArrowUpRight, Calendar, PiggyBank, Target, Shield } from "lucide-react";

export default function TransactionsPage() {
  const { user } = useUser();
  const db = useFirestore();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTransactions() {
      if (user) {
        const t = await getTransactions(db, user.uid);
        setTransactions(t);
      }
      setLoading(false);
    }
    fetchTransactions();
  }, [user, db]);

  const getTransactionIcon = (goalName: string) => {
    const name = goalName.toLowerCase();
    if (name.includes('safety') || name.includes('rainy')) return Shield;
    if (name.includes('trip') || name.includes('watch') || name.includes('iphone') || name.includes('phone')) return Target;
    return PiggyBank;
  };

  return (
    <main className="min-h-screen bg-background pt-32 pb-40 px-6">
      <Navigation />
      <div className="max-w-5xl mx-auto space-y-16">
        <header className="space-y-4">
          <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Ledger</p>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-foreground font-headline leading-none">Your History</h1>
          <p className="text-muted-foreground text-xl font-medium max-w-xl leading-relaxed">
            A precise record of your consistency. Watch your momentum grow.
          </p>
        </header>

        {loading ? (
          <div className="space-y-6">
            {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-28 bg-muted rounded-3xl animate-pulse" />)}
          </div>
        ) : (
          <div className="space-y-6">
            {transactions.length > 0 ? (
              transactions.map((t) => {
                const Icon = getTransactionIcon(t.goalName);
                return (
                  <Card key={t.id} className="border border-border bg-card hover:bg-muted/30 transition-all group rounded-[2.5rem] card-shadow overflow-hidden">
                    <CardContent className="p-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-10 px-12 gap-8">
                        <div className="flex items-center gap-8">
                          <div className="h-16 w-16 rounded-[1.4rem] bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-sm shrink-0">
                            <Icon className="h-8 w-8" />
                          </div>
                          <div className="space-y-1">
                            <p className="text-2xl font-black text-foreground tracking-tight font-headline">{t.goalName}</p>
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{t.description}</span>
                              <span className="h-1 w-1 rounded-full bg-border" />
                              <div className="flex items-center gap-2">
                                <Calendar className="h-3 w-3 text-muted-foreground/60" />
                                <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
                                  {new Date(t.transactionDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between sm:text-right gap-12 border-t sm:border-t-0 pt-6 sm:pt-0 border-border">
                          <div className="space-y-0">
                             <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-1 opacity-40">Contribution</p>
                             <p className="font-black text-primary text-4xl font-headline tracking-tighter">
                               +${t.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                             </p>
                          </div>
                          <div className="h-12 w-12 rounded-full border border-border flex items-center justify-center group-hover:border-primary/30 group-hover:bg-primary/5 transition-all shrink-0">
                            <ArrowUpRight className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            ) : (
              <div className="text-center py-40 bg-muted/10 rounded-[4rem] border border-dashed border-border/60">
                <History className="h-20 w-20 text-muted-foreground mx-auto mb-10 opacity-10" />
                <p className="text-2xl text-foreground font-black tracking-tight font-headline">No activity yet</p>
                <p className="text-muted-foreground mt-3 font-medium text-lg">Your savings momentum starts with your first deposit.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
