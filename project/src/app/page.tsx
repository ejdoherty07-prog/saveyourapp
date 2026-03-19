
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  CheckCircle2, 
  Target, 
  Zap, 
  Heart, 
  ShieldCheck,
  ChevronRight,
  HelpCircle,
  Trophy
} from "lucide-react";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { SaveYourLogo } from "@/components/logo";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function HomePage() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const heroImage = PlaceHolderImages.find(img => img.id === 'app-hero');
  const dashImage = PlaceHolderImages.find(img => img.id === 'feature-dashboard');

  return (
    <div className="min-h-screen bg-background">
      {/* Landing Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-24 flex items-center justify-between px-6 md:px-12 glass border-b border-border/40">
        <Link href="/" className="flex items-center gap-3 group">
          <SaveYourLogo className="h-10 w-10 text-primary transition-transform group-hover:scale-105" />
          <span className="text-xl font-black tracking-tighter text-foreground font-headline">SaveYour</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/auth" className="hidden md:block text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">
            Sign In
          </Link>
          <Link href="/auth">
            <Button className="h-12 px-8 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold transition-all hover:scale-105 shadow-lg shadow-primary/20">
              Get Started
            </Button>
          </Link>
        </div>
      </nav>
      
      {/* Hero Section */}
      <section className="relative pt-48 pb-24 md:pt-64 md:pb-40 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 text-center lg:text-left space-y-10 relative z-10">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/10 text-primary text-[11px] font-black uppercase tracking-[0.2em] mb-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Zap className="h-4 w-4" />
              <span>Smarter Savings for Everyone</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-foreground font-headline leading-[0.9] animate-in fade-in slide-in-from-bottom-8 duration-700">
              Turn your <span className="text-primary italic">wants</span> <br /> 
              into <span className="text-primary underline decoration-gold/30">wins</span>.
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-1000">
              A stress-free way to save for life's big moments. Build a safety net, hit your goals, and unlock rewards along the way.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 pt-6 animate-in fade-in slide-in-from-bottom-16 duration-1000">
              <Link href="/auth">
                <Button className="h-20 px-16 text-xl rounded-3xl bg-primary hover:bg-primary/90 text-white font-black transition-all hover:scale-105 shadow-2xl shadow-primary/30 group">
                  Start Saving Now
                  <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-1.5" />
                </Button>
              </Link>
              <div className="flex items-center gap-3 text-muted-foreground/60">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span className="text-xs font-bold uppercase tracking-widest">Free to start</span>
              </div>
            </div>
          </div>

          <div className="flex-1 relative w-full max-w-2xl lg:max-w-none animate-in fade-in zoom-in duration-1000">
            <div className="relative">
              <Image
                src={heroImage?.imageUrl || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200"}
                alt="Beach vacation dream goal"
                width={700}
                height={500}
                className="rounded-[32px] object-cover shadow-2xl w-full h-auto"
                priority
                data-ai-hint="beach vacation"
              />

              {/* Floating streak card */}
              <div className="absolute -bottom-6 left-6 bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-lg">
                  🔥
                </div>
                <div>
                  <p className="text-xs text-gray-500 tracking-wide uppercase">Current Streak</p>
                  <p className="font-semibold text-lg text-slate-900">12 Days</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Stats */}
      <section className="py-24 border-y border-border/40 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[
            { label: "Active Savers", val: "10k+" },
            { label: "Total Saved", val: "$2.4M" },
            { label: "Goals Hit", val: "45k+" },
            { label: "Safety First", val: "100%" }
          ].map((stat, i) => (
            <div key={i} className="space-y-1">
              <p className="text-4xl md:text-5xl font-black text-foreground font-headline">{stat.val}</p>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="py-40 px-6">
        <div className="max-w-6xl mx-auto space-y-32">
          <div className="text-center space-y-6 max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-foreground font-headline">Built for clarity.</h2>
            <p className="text-xl text-muted-foreground font-medium">Traditional banking is confusing. SaveYour is simple, visual, and rewarding.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-16 relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-border hidden lg:block z-0" />
            {[
              { 
                step: "01",
                title: "Create a Vision", 
                desc: "Whether it's a beach vacation, a luxury watch, or a rainy day fund, start with a clear goal.",
                icon: <Target className="h-10 w-10" />
              },
              { 
                step: "02",
                title: "Small Steps", 
                desc: "Contribute what you can, when you can. Every dollar adds up to your big win.",
                icon: <Zap className="h-10 w-10" />
              },
              { 
                step: "03",
                title: "Unlock Rewards", 
                desc: "Stay consistent to build streaks, unlock badges, and reach your milestones.",
                icon: <Trophy className="h-10 w-10" />
              }
            ].map((item, i) => (
              <div key={i} className="relative z-10 bg-background p-10 rounded-[3rem] border border-border card-shadow space-y-8 flex flex-col items-center text-center">
                <div className="h-20 w-20 rounded-3xl bg-primary text-white flex items-center justify-center shadow-xl shadow-primary/20">
                  {item.icon}
                </div>
                <div className="space-y-4">
                  <p className="text-[11px] font-black text-primary uppercase tracking-[0.4em]">Step {item.step}</p>
                  <h3 className="text-2xl font-bold text-foreground tracking-tight">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed font-medium">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section className="py-40 px-6 bg-primary overflow-hidden relative group">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent opacity-50" />
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-24 relative z-10">
          <div className="flex-1 space-y-12 text-white">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] font-headline">
              Your financial <br /> safety net.
            </h2>
            <p className="text-xl text-white/80 max-w-xl font-medium leading-relaxed">
              We prioritize your Rainy Day Fund. Before you save for the big trip, we help you build a buffer so you can sleep better at night.
            </p>
            <div className="space-y-6">
              {[
                "Personalized AI motivation",
                "Real-time progress tracking",
                "Streak-based rewards system",
                "Encrypted and secure data"
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center">
                    <CheckCircle2 className="h-5 w-5 text-white" />
                  </div>
                  <span className="font-bold tracking-tight text-white/90">{feature}</span>
                </div>
              ))}
            </div>
            <Link href="/auth" className="block pt-8">
              <Button size="lg" className="h-20 px-12 bg-white text-primary hover:bg-white/90 rounded-[1.5rem] text-xl font-black shadow-2xl shadow-black/20 group">
                Join the Community <ChevronRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
          <div className="flex-1 w-full relative">
            <div className="relative rounded-[4rem] border-8 border-white/20 shadow-[0_40px_100px_rgba(0,0,0,0.3)] overflow-hidden aspect-[4/3]">
               <Image 
                src={dashImage?.imageUrl || "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"} 
                alt="App Dashboard" 
                fill 
                className="object-cover"
                data-ai-hint="dashboard app"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-40 px-6">
        <div className="max-w-4xl mx-auto space-y-20">
          <div className="text-center space-y-6">
            <div className="h-16 w-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-8">
              <HelpCircle className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-foreground font-headline">Common Questions</h2>
            <p className="text-xl text-muted-foreground font-medium">Everything you need to know about starting your journey.</p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              { 
                q: "Is my data secure?", 
                a: "Yes. We use industry-standard encryption and Firebase's secure infrastructure to ensure your financial visions are seen only by you." 
              },
              { 
                q: "Is this a real bank account?", 
                a: "SaveYour is a tracking and motivational tool. We don't hold your actual cash; instead, we help you manage your savings behavior and goals across any accounts you use." 
              },
              { 
                q: "How do streaks work?", 
                a: "A streak grows every consecutive calendar day you make a contribution of any size. If you miss a day, it resets—keeping you accountable!" 
              },
              { 
                q: "Is SaveYour free to use?", 
                a: "Our core mission is to help everyone save. The base app is completely free to help you build your safety net." 
              }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-border rounded-[2rem] px-10 bg-card card-shadow overflow-hidden">
                <AccordionTrigger className="py-8 text-xl font-bold text-foreground hover:no-underline font-headline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-8 text-lg text-muted-foreground font-medium leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 border-t border-border bg-muted/20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center space-y-16">
          <div className="flex flex-col items-center gap-6">
            <SaveYourLogo className="h-16 w-16 text-primary" />
            <h2 className="text-3xl font-black tracking-tighter text-foreground font-headline">SaveYour</h2>
            <p className="text-muted-foreground font-medium text-center max-w-sm">Helping you reach your potential through consistent, stress-free savings.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
            <Link href="/auth" className="hover:text-primary transition-colors">Security</Link>
            <Link href="/auth" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/auth" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/auth" className="hover:text-primary transition-colors">Contact Support</Link>
          </div>

          <div className="w-full h-px bg-border/40" />
          
          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8">
            <p className="text-xs font-medium text-muted-foreground/40 italic">&copy; {currentYear ?? "2025"} SaveYour Fintech. Not a banking institution.</p>
            <div className="flex gap-6">
              {[Zap, ShieldCheck, Heart].map((Icon, i) => (
                <div key={i} className="h-10 w-10 rounded-xl bg-card border border-border flex items-center justify-center text-muted-foreground/40">
                  <Icon className="h-5 w-5" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
