"use client";

import { useUser } from "@/context/UserContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import DemoSwitcher from "@/components/DemoSwitcher";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    } else if (user && !user.onboardingComplete) {
      router.push("/onboarding");
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || !user?.onboardingComplete) return null;

  return (
    <div className="min-h-screen bg-surface-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {children}
      </main>
      <DemoSwitcher />
    </div>
  );
}
