
"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useUser, useFirestore } from "@/firebase";
import { initializeUser } from "@/lib/db";
import { Loader2 } from "lucide-react";

/**
 * Global AuthGuard component.
 * Handles all redirection logic based on authentication state and onboarding progress.
 */
export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const router = useRouter();
  const pathname = usePathname();
  const [initLoading, setInitLoading] = useState(false);

  useEffect(() => {
    async function handleNavigation() {
      if (isUserLoading) return;

      const publicRoutes = ["/", "/auth"];
      const isPublicRoute = publicRoutes.includes(pathname);
      const isAuthPage = pathname === "/auth";
      const isOnboardingPage = pathname === "/onboarding";

      // 1. If logged out
      if (!user) {
        if (!isPublicRoute && !isOnboardingPage) {
          router.push("/auth");
        }
        return;
      }

      // 2. If logged in, check profile
      setInitLoading(true);
      try {
        const profile = await initializeUser(db, user.uid, user.email, user.displayName);
        
        if (!profile.onboardingComplete) {
          if (!isOnboardingPage) router.push("/onboarding");
        } else {
          if (isAuthPage || isOnboardingPage) router.push("/dashboard");
        }
      } catch (error) {
        console.error("AuthGuard error:", error);
      } finally {
        setInitLoading(false);
      }
    }

    handleNavigation();
  }, [user, isUserLoading, pathname, db, router]);

  if (isUserLoading || initLoading) {
    return (
      <div className="fixed inset-0 flex flex-col items-center justify-center bg-background z-[9999]">
        <div className="h-12 w-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
        <p className="mt-4 text-[10px] font-black uppercase tracking-[0.3em] text-primary">Securing Session...</p>
      </div>
    );
  }

  return <>{children}</>;
}
