
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, History, Target, LogOut, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { SaveYourLogo } from "@/components/logo";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: Home },
  { label: "Visions", href: "/goals", icon: Target },
  { label: "Rewards", href: "/rewards", icon: Trophy },
  { label: "Ledger", href: "/transactions", icon: History },
];

export function Navigation() {
  const pathname = usePathname();
  const auth = useAuth();
  const isPublicPage = pathname === "/auth" || pathname === "/" || pathname === "/onboarding";

  if (isPublicPage) return null;

  return (
    <>
      {/* Desktop Floating Bar */}
      <header className="fixed top-8 left-1/2 -translate-x-1/2 hidden md:flex h-20 items-center justify-between px-10 glass rounded-[2.5rem] z-50 w-full max-w-6xl">
        <Link href="/dashboard" className="flex items-center gap-4">
          <SaveYourLogo className="h-10 w-10 text-primary" />
          <span className="text-2xl font-black tracking-tighter text-foreground font-headline">SaveYour</span>
        </Link>
        
        <nav className="flex items-center gap-2 bg-muted/30 p-1.5 rounded-[1.5rem]">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-8 py-3 text-[11px] font-black uppercase tracking-widest rounded-[1.2rem] transition-all",
                  isActive 
                    ? "bg-white text-primary shadow-sm" 
                    : "text-muted-foreground hover:text-foreground hover:bg-white/40"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Button
          variant="ghost"
          onClick={() => signOut(auth)}
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-[1.2rem] px-6"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </header>

      {/* Mobile Bottom Bar */}
      <div className="fixed bottom-8 left-6 right-6 md:hidden z-50">
        <nav className="flex h-20 items-center justify-around glass rounded-[2.5rem] px-6 shadow-2xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center justify-center h-14 w-14 rounded-full",
                  isActive ? "text-primary bg-primary/5" : "text-muted-foreground/60"
                )}
              >
                <Icon className="h-6 w-6" />
              </Link>
            );
          })}
          <button onClick={() => signOut(auth)} className="h-14 w-14 flex items-center justify-center text-muted-foreground/40">
            <LogOut className="h-6 w-6" />
          </button>
        </nav>
      </div>
    </>
  );
}
