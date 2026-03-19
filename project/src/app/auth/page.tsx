"use client";

import { useState } from "react";
import { useAuth } from "@/firebase";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  signInAnonymously
} from "firebase/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Loader2, Sparkles, ShieldCheck } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { SaveYourLogo } from "@/components/logo";

export default function AuthPage() {
  const auth = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isRegister) {
        const userCred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(userCred.user, { displayName: name });
        toast({ title: "Welcome to SaveYour!", description: "Let's reach your goals together." });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Welcome back", description: "Ready to keep growing?" });
      }
    } catch (error: any) {
      toast({ 
        title: "Auth failed", 
        description: "Check your details and try again.", 
        variant: "destructive" 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    try {
      await signInAnonymously(auth);
      toast({ title: "Guest Mode", description: "Feel free to look around." });
    } catch (error: any) {
      toast({ title: "Error", description: "Couldn't start demo. Try again later.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="flex flex-col items-center mb-10 gap-4 relative">
        <div className="flex items-center justify-center">
          <SaveYourLogo className="h-24 w-24 text-primary" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tighter text-foreground font-headline">SaveYour</h1>
        <p className="text-muted-foreground font-bold text-center max-w-xs text-[10px] uppercase tracking-[0.3em]">
          Simple savings for everyone.
        </p>
      </div>

      <Card className="w-full max-w-md border-border bg-card card-shadow rounded-[2.5rem] p-4 relative">
        <CardHeader className="text-center pb-6">
          <CardTitle className="text-3xl font-bold tracking-tight text-foreground">{isRegister ? "Join SaveYour" : "Welcome Back"}</CardTitle>
          <CardDescription className="text-muted-foreground font-medium">
            {isRegister ? "Start your journey toward what matters." : "Ready to check your progress?"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAuth} className="space-y-4">
            {isRegister && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Your Name</label>
                <Input
                  placeholder="e.g., Alex Rivers"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="h-14 rounded-2xl bg-muted/50 border-border focus:border-primary/50 transition-all font-medium px-6"
                />
              </div>
            )}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Email</label>
              <Input
                type="email"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-14 rounded-2xl bg-muted/50 border-border focus:border-primary/50 transition-all font-medium px-6"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Password</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-14 rounded-2xl bg-muted/50 border-border focus:border-primary/50 transition-all font-medium px-6"
              />
            </div>
            <Button type="submit" className="w-full h-16 text-lg font-bold rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 mt-4" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isRegister ? "Start Saving" : "Sign In"}
            </Button>
          </form>

          <div className="mt-8 flex items-center gap-6">
            <div className="h-[1px] flex-1 bg-border" />
            <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest">OR</span>
            <div className="h-[1px] flex-1 bg-border" />
          </div>

          <Button 
            variant="outline" 
            className="w-full mt-6 h-14 border-border hover:bg-muted text-foreground rounded-2xl font-bold" 
            onClick={handleDemoLogin}
            disabled={loading}
          >
            <Sparkles className="mr-2 h-5 w-5 text-gold" />
            Try the Demo
          </Button>
        </CardContent>
        <CardFooter className="justify-center pt-2">
          <Button variant="link" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors" onClick={() => setIsRegister(!isRegister)}>
            {isRegister ? "Already have an account? Sign in" : "New here? Create an account"}
          </Button>
        </CardFooter>
      </Card>
      
      <div className="mt-12 flex items-center gap-2 text-muted-foreground/40 font-bold uppercase tracking-[0.2em] text-[10px]">
        <ShieldCheck className="h-4 w-4" />
        <span>Secure Connection</span>
      </div>
    </div>
  );
}
