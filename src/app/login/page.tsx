"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useUser } from "@/context/UserContext";
import { UserState } from "@/lib/types";
import { Mail, Lock, ArrowRight, Sparkles } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedState, setSelectedState] = useState<UserState>("new");
  const { login } = useUser();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedState);
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-surface-50">
      <Navbar />
      <div className="relative flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-12">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 top-20 h-72 w-72 rounded-full bg-brand-200/25 blur-3xl" />
          <div className="absolute -right-32 bottom-20 h-60 w-60 rounded-full bg-accent-200/20 blur-3xl" />
          <div className="absolute inset-0 dot-pattern opacity-30" />
        </div>
        <div className="relative w-full max-w-md">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-lg font-bold text-white shadow-glow-sm">
              <Sparkles size={20} />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
            <p className="mt-2 text-sm text-slate-500">Log in to your CredLane account</p>
          </div>

          <form onSubmit={handleLogin} className="glass-card rounded-2xl p-8">
            {/* Demo state selector */}
            <div className="mb-6 rounded-xl border border-amber-200/60 bg-amber-50/70 p-4 backdrop-blur-sm">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-amber-700">
                Demo: Select user state
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(["new", "incomplete", "emerging", "job-ready"] as UserState[]).map((state) => (
                  <button
                    key={state}
                    type="button"
                    onClick={() => setSelectedState(state)}
                    className={`rounded-xl px-3 py-2.5 text-xs font-semibold capitalize transition-all ${
                      selectedState === state
                        ? "bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-md shadow-brand-500/25"
                        : "bg-white/80 text-slate-600 hover:bg-white border border-slate-200/60"
                    }`}
                  >
                    {state.replace("-", " ")}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Email</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200/60 bg-white/70 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 backdrop-blur-sm transition focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-slate-200/60 bg-white/70 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 backdrop-blur-sm transition focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary mt-6 flex w-full items-center justify-center gap-2 py-3 text-sm"
            >
              Log In
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-500">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-medium text-brand-600 hover:text-brand-700">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
