
"use client";

import { useEffect, useState } from "react";
import { Navigation } from "@/components/navigation";
import { SavingsGoal } from "@/lib/types";
import { getGoals, createGoal, deleteGoal } from "@/lib/db";
import { useUser, useFirestore } from "@/firebase";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Plus, 
  Loader2, 
  Calendar, 
  Target as TargetIcon, 
  Sparkles, 
  Compass,
  Watch,
  Home,
  Plane,
  Gift,
  Gamepad2,
  Smartphone,
  Heart,
  Shield,
  ChevronRight,
  Trash2,
  AlertCircle
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const ICONS = [
  { id: "Target", icon: TargetIcon },
  { id: "Watch", icon: Watch },
  { id: "Home", icon: Home },
  { id: "Plane", icon: Plane },
  { id: "Gift", icon: Gift },
  { id: "Gamepad2", icon: Gamepad2 },
  { id: "Smartphone", icon: Smartphone },
  { id: "Heart", icon: Heart },
];

const getIcon = (iconId: string) => {
  const item = ICONS.find(i => i.id === iconId);
  if (iconId === "Shield") return Shield;
  return item ? item.icon : TargetIcon;
};

export default function GoalsPage() {
  const { user } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [goals, setGoals] = useState<SavingsGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [newGoalLoading, setNewGoalLoading] = useState(false);
  
  // Deletion State
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [deadline, setDeadline] = useState("");
  const [selectedIcon, setSelectedIcon] = useState("Target");

  const fetchGoals = async () => {
    if (user) {
      const g = await getGoals(db, user.uid);
      setGoals(g);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchGoals();
  }, [user, db]);

  const handleCreateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !target || !user) {
      toast({ title: "Name & Target required", description: "Tell us what you're saving for.", variant: "destructive" });
      return;
    }

    const numTarget = parseFloat(target);
    if (isNaN(numTarget) || numTarget <= 0) {
      toast({ title: "Check your amount", description: "The target should be more than zero.", variant: "destructive" });
      return;
    }

    setNewGoalLoading(true);
    try {
      await createGoal(db, user.uid, {
        name,
        targetAmount: numTarget,
        icon: selectedIcon,
        deadline: deadline || undefined,
      });

      toast({ title: "New vision started!", description: "You've taken the first step toward something great." });
      setOpen(false);
      resetForm();
      fetchGoals();
    } catch (error) {
      toast({ title: "Error", description: "Could not create goal. Please try again.", variant: "destructive" });
    } finally {
      setNewGoalLoading(false);
    }
  };

  const handleDeleteGoal = async () => {
    if (!deleteId || !user) return;
    setDeleteLoading(true);
    try {
      await deleteGoal(db, user.uid, deleteId);
      toast({ title: "Vision removed", description: "The savings goal has been deleted." });
      fetchGoals();
    } catch (error: any) {
      toast({ title: "Error", description: error.message || "Could not delete vision.", variant: "destructive" });
    } finally {
      setDeleteLoading(false);
      setDeleteId(null);
    }
  };

  const resetForm = () => {
    setName("");
    setTarget("");
    setDeadline("");
    setSelectedIcon("Target");
  };

  return (
    <main className="min-h-screen bg-background pt-40 pb-40 px-6">
      <Navigation />
      <div className="max-w-7xl mx-auto space-y-24">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-12 animate-in fade-in duration-700">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
               <span className="h-1.5 w-12 bg-primary rounded-full shadow-sm" />
               <p className="text-[11px] font-black text-primary uppercase tracking-[0.4em]">Savings Visions</p>
            </div>
            <h1 className="text-5xl md:text-8xl font-extrabold tracking-tighter text-foreground font-headline leading-none">Your Future</h1>
            <p className="text-muted-foreground text-xl font-medium max-w-xl leading-relaxed">
              Everything you're working toward. Break your big dreams into manageable steps.
            </p>
          </div>
          <Dialog open={open} onOpenChange={(val) => { setOpen(val); if(!val) resetForm(); }}>
            <DialogTrigger asChild>
              <Button className="rounded-[1.5rem] h-20 px-12 text-xl font-bold bg-primary text-white shadow-2xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95 group">
                <Plus className="mr-3 h-7 w-7 transition-transform group-hover:rotate-90 duration-500" />
                New Vision
              </Button>
            </DialogTrigger>
            <DialogContent className="rounded-[3.5rem] bg-card border-border p-12 shadow-2xl sm:max-w-xl animate-in zoom-in-95 duration-300">
              <DialogHeader className="pb-8">
                <DialogTitle className="text-4xl font-black tracking-tighter text-foreground font-headline">Start a Vision</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleCreateGoal} className="space-y-10">
                <div className="space-y-3">
                  <Label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">What are you saving for?</Label>
                  <Input 
                    placeholder="e.g., Summer Trip, New iPhone" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)} 
                    required 
                    className="h-16 rounded-2xl bg-muted/50 border-border text-foreground font-bold px-8 text-lg" 
                  />
                </div>

                <div className="space-y-4">
                  <Label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">Choose an Icon</Label>
                  <div className="grid grid-cols-4 gap-4">
                    {ICONS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedIcon(item.id)}
                          className={cn(
                            "h-16 w-16 rounded-2xl flex items-center justify-center transition-all border-2",
                            selectedIcon === item.id 
                              ? "bg-primary text-white border-primary shadow-lg scale-105" 
                              : "bg-muted/50 text-muted-foreground border-transparent hover:border-primary/30"
                          )}
                        >
                          <Icon className="h-7 w-7" />
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">Target Amount ($)</Label>
                    <Input 
                      type="number" 
                      placeholder="0.00" 
                      value={target} 
                      onChange={(e) => setTarget(e.target.value)} 
                      required 
                      className="h-16 rounded-2xl bg-muted/50 border-border text-3xl font-black px-8 text-foreground font-headline" 
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground/60 ml-1">Deadline (Optional)</Label>
                    <Input 
                      type="date" 
                      value={deadline} 
                      onChange={(e) => setDeadline(e.target.value)} 
                      className="h-16 rounded-2xl bg-muted/50 border-border text-foreground font-bold px-8" 
                    />
                  </div>
                </div>

                <DialogFooter className="pt-6">
                  <Button type="submit" className="w-full h-20 rounded-[1.5rem] text-xl font-bold bg-primary text-white shadow-2xl shadow-primary/20 flex items-center justify-center gap-3 transition-all hover:scale-[1.01]" disabled={newGoalLoading}>
                    {newGoalLoading ? <Loader2 className="h-6 w-6 animate-spin" /> : <>Start Your Journey <ChevronRight className="h-6 w-6" /></>}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </header>

        {loading ? (
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map(i => <Skeleton key={i} className="h-80 rounded-[3rem]" />)}
          </div>
        ) : (
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3 animate-in fade-in slide-in-from-bottom-12 duration-1000">
            {goals.map((goal) => {
              const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
              const Icon = getIcon(goal.icon);
              return (
                <Card key={goal.id} className="border border-border bg-card rounded-[3rem] p-12 space-y-10 group card-shadow transition-all relative overflow-hidden cursor-default">
                  {!goal.isRainyDayFund && (
                    <button 
                      onClick={() => setDeleteId(goal.id)}
                      className="absolute top-8 right-8 h-10 w-10 rounded-full bg-muted/50 text-muted-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-destructive/10 hover:text-destructive transition-all"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  )}
                  <div className="flex items-center justify-between">
                    <div className="h-16 w-16 rounded-[1.4rem] bg-primary/5 text-primary flex items-center justify-center group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                      <Icon className="h-8 w-8" />
                    </div>
                    {goal.isRainyDayFund && (
                      <span className="text-[10px] font-black text-primary bg-primary/5 px-5 py-2 rounded-full uppercase tracking-widest shadow-sm">Safety Net</span>
                    )}
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-3xl font-black tracking-tight text-foreground font-headline leading-tight">{goal.name}</CardTitle>
                    <div className="flex items-center gap-2 text-muted-foreground/60 text-[10px] font-bold uppercase tracking-widest">
                      <Compass className="h-3 w-3" /> Growth Progress
                    </div>
                  </div>
                  <div className="space-y-8">
                    <div className="flex justify-between items-end">
                      <div className="space-y-1">
                        <p className="text-5xl font-black text-foreground leading-none font-headline">${goal.currentAmount.toLocaleString()}</p>
                        <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest pt-1">Saved Toward Goal</p>
                      </div>
                      <p className="text-4xl font-black text-primary font-headline">{Math.round(progress)}%</p>
                    </div>
                    <div className="space-y-4">
                      <Progress value={progress} className="h-3.5 bg-muted shadow-inner" />
                      <div className="flex justify-between items-center text-[10px] font-black text-muted-foreground/60 uppercase tracking-widest">
                        <span>Target: ${goal.targetAmount.toLocaleString()}</span>
                        {goal.deadline && (
                           <span className="flex items-center gap-2 text-foreground/80"><Calendar className="h-3.5 w-3.5" /> {new Date(goal.deadline).toLocaleDateString()}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
            {goals.length === 0 && (
              <div className="md:col-span-2 lg:col-span-3 py-40 text-center bg-muted/5 rounded-[3.5rem] border border-dashed border-border/60 animate-in zoom-in-95 duration-1000">
                <div className="h-24 w-24 bg-muted/10 rounded-full flex items-center justify-center mx-auto mb-10">
                  <Sparkles className="h-12 w-12 text-muted-foreground/20" />
                </div>
                <p className="text-3xl text-foreground font-black tracking-tighter mb-4 font-headline uppercase">No visions yet</p>
                <p className="text-muted-foreground max-w-sm mx-auto font-medium text-lg leading-relaxed">
                  Start your first savings vision to begin tracking your journey here.
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <AlertDialog open={!!deleteId} onOpenChange={(val) => !val && setDeleteId(null)}>
        <AlertDialogContent className="rounded-[2.5rem] p-12">
          <AlertDialogHeader>
            <div className="h-16 w-16 rounded-2xl bg-destructive/10 text-destructive flex items-center justify-center mb-6">
              <AlertCircle className="h-8 w-8" />
            </div>
            <AlertDialogTitle className="text-3xl font-black font-headline">Delete this Vision?</AlertDialogTitle>
            <AlertDialogDescription className="text-lg font-medium text-muted-foreground">
              This will remove the goal and all its progress. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="pt-6">
            <AlertDialogCancel className="rounded-2xl h-16 font-bold px-8">Cancel</AlertDialogCancel>
            <Button 
              onClick={handleDeleteGoal} 
              disabled={deleteLoading}
              variant="destructive"
              className="rounded-2xl h-16 font-bold px-8"
            >
              {deleteLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Delete Vision"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
}
