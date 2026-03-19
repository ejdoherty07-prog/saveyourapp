
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser, useFirestore } from "@/firebase";
import { completeOnboarding } from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { SaveYourLogo } from "@/components/logo";
import { ArrowRight, ChevronRight, Loader2, Sparkles, ShieldCheck, Target } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function OnboardingPage() {
  const { user } = useUser();
  const db = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [rdfTarget, setRdfTarget] = useState("1000");
  const [goalName, setGoalName] = useState("");
  const [goalTarget, setGoalTarget] = useState("");

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async () => {
    if (!user) return;
    if (!name) {
      toast({ title: "Name required", description: "What should we call you?", variant: "destructive" });
      setStep(1);
      return;
    }

    setLoading(true);
    try {
      await completeOnboarding(db, user.uid, {
        displayName: name,
        rdfTarget: parseFloat(rdfTarget) || 1000,
        firstGoal: goalName ? { name: goalName, target: parseFloat(goalTarget) || 0 } : undefined
      });
      
      toast({ title: "Welcome home!", description: "Your savings journey begins now." });
      
      // Explicitly navigate to the dashboard to trigger AuthGuard re-evaluation
      router.push("/dashboard");
    } catch (error: any) {
      console.error("Onboarding submission error:", error);
      toast({ 
        title: "Error", 
        description: "Something went wrong saving your settings. Please try again.", 
        variant: "destructive" 
      });
      setLoading(false);
    }
  };

  const steps = [
    {
      id: 1,
      title: "First things first.",
      desc: "What should we call you?",
      icon: <Sparkles className="h-10 w-10 text-primary" />,
      content: (
        <div className="space-y-4">
          <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Your Name</Label>
          <Input 
            placeholder="e.g., Alex Rivers" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            className="h-16 rounded-2xl bg-muted/50 border-border text-xl font-bold px-8"
          />
        </div>
      )
    },
    {
      id: 2,
      title: "Secure your future.",
      desc: "Let's set a target for your Safety Net.",
      icon: <ShieldCheck className="h-10 w-10 text-primary" />,
      content: (
        <div className="space-y-4">
          <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Emergency Fund Target ($)</Label>
          <Input 
            type="number"
            placeholder="1000" 
            value={rdfTarget} 
            onChange={(e) => setRdfTarget(e.target.value)}
            className="h-20 rounded-2xl bg-muted/50 border-border text-4xl font-black px-8 font-headline"
          />
          <p className="text-xs text-muted-foreground font-medium italic">
            Most financial experts recommend starting with $1,000 for peace of mind.
          </p>
        </div>
      )
    },
    {
      id: 3,
      title: "One more thing.",
      desc: "Are you saving for something special?",
      icon: <Target className="h-10 w-10 text-primary" />,
      content: (
        <div className="space-y-8">
          <div className="space-y-4">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Vision Name (Optional)</Label>
            <Input 
              placeholder="e.g., Summer Trip, New iPhone" 
              value={goalName} 
              onChange={(e) => setGoalName(e.target.value)}
              className="h-16 rounded-2xl bg-muted/50 border-border text-xl font-bold px-8"
            />
          </div>
          {goalName && (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-4">
              <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Target Amount ($)</Label>
              <Input 
                type="number"
                placeholder="500" 
                value={goalTarget} 
                onChange={(e) => setGoalTarget(e.target.value)}
                className="h-16 rounded-2xl bg-muted/50 border-border text-2xl font-black px-8 font-headline"
              />
            </div>
          )}
        </div>
      )
    }
  ];

  const current = steps.find(s => s.id === step);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="w-full max-w-xl space-y-12 relative z-10">
        <div className="flex flex-col items-center gap-6">
          <SaveYourLogo className="h-20 w-20 text-primary" />
          <div className="flex gap-2">
            {[1, 2, 3].map(i => (
              <div 
                key={i} 
                className={cn(
                  "h-1.5 w-12 rounded-full transition-all duration-500",
                  step >= i ? "bg-primary" : "bg-muted"
                )} 
              />
            ))}
          </div>
        </div>

        <Card className="rounded-[3rem] border-none shadow-2xl overflow-hidden bg-card">
          <CardContent className="p-12 md:p-16 space-y-12">
            <div className="space-y-4 text-center">
              <div className="mx-auto h-20 w-20 rounded-3xl bg-primary/5 flex items-center justify-center mb-8">
                {current?.icon}
              </div>
              <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-foreground font-headline">
                {current?.title}
              </h1>
              <p className="text-muted-foreground text-lg font-medium">
                {current?.desc}
              </p>
            </div>

            <div className="min-h-[160px] flex flex-col justify-center">
              {current?.content}
            </div>

            <div className="flex items-center gap-4 pt-4">
              {step > 1 && (
                <Button 
                  variant="ghost" 
                  onClick={handleBack}
                  disabled={loading}
                  className="h-16 px-8 rounded-2xl font-bold text-muted-foreground hover:text-foreground"
                >
                  Back
                </Button>
              )}
              <Button 
                onClick={step === 3 ? handleSubmit : handleNext}
                disabled={loading}
                className="flex-1 h-20 rounded-[1.5rem] text-xl font-bold bg-primary text-white shadow-2xl shadow-primary/20 transition-all hover:scale-[1.01] active:scale-95"
              >
                {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : (
                  <>
                    {step === 3 ? "All Set!" : "Continue"}
                    <ChevronRight className="ml-2 h-6 w-6" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">
          Your data is encrypted and secure.
        </p>
      </div>
    </div>
  );
}
