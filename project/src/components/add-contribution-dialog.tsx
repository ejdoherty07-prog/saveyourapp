"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Loader2, ChevronRight, Landmark, CheckCircle2 } from "lucide-react";
import { addContribution } from "@/lib/db";
import { SavingsGoal } from "@/lib/types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useFirestore } from "@/firebase";

export function AddContributionDialog({ uid, goals, onRefresh }: { uid: string, goals: SavingsGoal[], onRefresh: () => void }) {
  const db = useFirestore();
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [amount, setAmount] = useState("");
  const [goalId, setGoalId] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goalId) {
      toast({ title: "Choose a goal", description: "Select which vision you're saving for.", variant: "destructive" });
      return;
    }
    
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      toast({ title: "Invalid amount", description: "Enter a positive number to save.", variant: "destructive" });
      return;
    }

    setLoading(true);
    try {
      await addContribution(db, uid, goalId, numAmount, description);
      setIsSuccess(true);
      
      toast({ title: "Contribution saved!", description: "Nice job reaching closer to your goal." });

      setTimeout(() => {
        setOpen(false);
        setIsSuccess(false);
        onRefresh();
        setAmount("");
        setGoalId("");
        setDescription("");
      }, 1600);

    } catch (error: any) {
      toast({ title: "Oops!", description: "We couldn't record that right now. Try again.", variant: "destructive" });
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => {
      if (!loading && !isSuccess) setOpen(val);
    }}>
      <DialogTrigger asChild>
        <Button className="rounded-[1.5rem] h-16 px-10 text-lg font-bold bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95 group">
          <Plus className="mr-2 h-6 w-6 group-hover:rotate-90 transition-transform duration-500" />
          Add Savings
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] rounded-[3rem] bg-card border-border p-12 shadow-2xl overflow-hidden min-h-[440px] flex flex-col justify-center animate-in zoom-in-95 duration-300">
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 blur-[80px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        {isSuccess ? (
          <div className="flex flex-col items-center justify-center space-y-8 py-10 animate-in fade-in zoom-in-90 duration-500">
            <div className="h-28 w-28 rounded-full bg-primary/10 flex items-center justify-center text-primary relative shadow-inner">
               <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-ping" />
              <CheckCircle2 className="h-14 w-14" />
            </div>
            <div className="text-center space-y-3">
              <h3 className="text-4xl font-black tracking-tighter text-foreground font-headline">Deposit Logged!</h3>
              <p className="text-muted-foreground font-medium text-lg">Keep up the great momentum.</p>
            </div>
          </div>
        ) : (
          <>
            <DialogHeader className="pb-10 relative z-10">
              <DialogTitle className="flex items-center gap-5 text-4xl font-extrabold tracking-tighter text-foreground font-headline">
                <div className="h-14 w-14 rounded-[1.4rem] bg-primary/10 text-primary flex items-center justify-center shadow-sm">
                  <Landmark className="h-7 w-7" />
                </div>
                Record Savings
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
              <div className="space-y-3">
                <Label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">Select Vision</Label>
                <Select onValueChange={setGoalId} value={goalId}>
                  <SelectTrigger className="h-16 rounded-2xl bg-muted/50 border-border/60 text-foreground font-bold px-8 focus:ring-primary/50 transition-all text-lg">
                    <SelectValue placeholder="Which goal is this for?" />
                  </SelectTrigger>
                  <SelectContent className="rounded-2xl bg-card border-border shadow-2xl p-2">
                    {goals.length > 0 ? (
                      goals.map((goal) => (
                        <SelectItem key={goal.id} value={goal.id} className="rounded-xl py-4 font-bold text-base cursor-pointer hover:bg-muted/50 transition-colors">
                          {goal.name} (${goal.currentAmount.toLocaleString()} saved)
                        </SelectItem>
                      ))
                    ) : (
                      <div className="p-6 text-center text-sm text-muted-foreground font-medium">No active goals yet</div>
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label htmlFor="amount" className="text-[11px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">Amount ($)</Label>
                <div className="relative group">
                  <span className="absolute left-8 top-1/2 -translate-y-1/2 text-3xl font-black text-muted-foreground group-focus-within:text-primary transition-colors">$</span>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                    disabled={loading}
                    className="h-20 rounded-2xl bg-muted/50 border-border/60 text-4xl font-black pl-14 pr-8 text-foreground placeholder:opacity-10 focus:border-primary/50 transition-all font-headline"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <Label htmlFor="description" className="text-[11px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">Note (Optional)</Label>
                <Input
                  id="description"
                  placeholder="e.g., Rounding up from coffee"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={loading}
                  className="h-16 rounded-2xl bg-muted/50 border-border/60 px-8 font-bold text-base text-foreground focus:border-primary/50 transition-all"
                />
              </div>
              <DialogFooter className="pt-6">
                <Button type="submit" disabled={loading} className="w-full h-20 rounded-[1.5rem] text-xl font-bold bg-primary hover:bg-primary/90 text-white shadow-2xl shadow-primary/20 flex items-center justify-center gap-3 group transition-all hover:scale-[1.01] active:scale-95">
                  {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : "Confirm Deposit"}
                  {!loading && <ChevronRight className="h-6 w-6 group-hover:translate-x-1.5 transition-transform" />}
                </Button>
              </DialogFooter>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}