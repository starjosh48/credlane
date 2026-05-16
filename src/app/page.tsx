"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Shield, BarChart3, Users, ArrowRight, CheckCircle2, Zap, Sparkles, Star } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-surface-50">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Animated background orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-200/30 blur-3xl animate-float" />
          <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-accent-200/20 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-brand-100/40 blur-3xl animate-float" style={{ animationDelay: '4s' }} />
          <div className="absolute inset-0 dot-pattern opacity-40" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 sm:px-6 lg:px-8 lg:pt-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-white/70 px-5 py-2 text-sm font-medium text-brand-700 shadow-card backdrop-blur-sm">
              <Sparkles size={14} className="text-brand-500" />
              AI-Powered Talent Verification
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              Prove your skills.
              <br />
              <span className="gradient-text-shine">Get verified.</span>
              <br />
              Get hired.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-500">
              CredLane assesses your real abilities through AI-powered evaluations, assigns you a
              verified level, and makes your profile discoverable to employers — no fluff, just proof.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/signup"
                className="btn-primary inline-flex items-center gap-2 px-8 py-3.5 text-base"
              >
                Start Your Assessment
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/login"
                className="btn-secondary inline-flex items-center gap-2 px-8 py-3.5 text-base"
              >
                Log In
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-accent-500" /> Free to use</span>
              <span className="flex items-center gap-1.5"><Shield size={14} className="text-brand-400" /> AI-verified</span>
              <span className="flex items-center gap-1.5"><Star size={14} className="text-amber-400" /> Trusted by employers</span>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative border-t border-slate-100/60 bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mb-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-600">The process</span>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">How CredLane Works</h2>
            <p className="mt-4 text-slate-500">
              Three stages. One verified profile. Real results.
            </p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Get to Know You",
                desc: "Tell us about your specialization, tools, experience level, and work preferences.",
                icon: Users,
                time: "5–10 mins",
                gradient: "from-brand-500/10 to-purple-500/10",
                iconBg: "bg-brand-100",
                iconColor: "text-brand-600",
              },
              {
                step: "02",
                title: "Skill Evaluation",
                desc: "We evaluate your claims and assign a validated experience level — fairly and transparently.",
                icon: BarChart3,
                time: "15–20 mins",
                gradient: "from-blue-500/10 to-brand-500/10",
                iconBg: "bg-blue-100",
                iconColor: "text-blue-600",
              },
              {
                step: "03",
                title: "Main Assessment",
                desc: "A deep skills assessment that generates your verified score, AI report, and public profile.",
                icon: Shield,
                time: "20–35 mins",
                gradient: "from-accent-500/10 to-emerald-500/10",
                iconBg: "bg-accent-100",
                iconColor: "text-accent-600",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="card-elevated group relative overflow-hidden p-8"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative">
                  <div className="mb-4 text-xs font-bold uppercase tracking-widest text-brand-500">
                    Step {item.step}
                  </div>
                  <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${item.iconBg} ${item.iconColor} transition-transform duration-300 group-hover:scale-110`}>
                    <item.icon size={22} />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{item.desc}</p>
                  <div className="mt-5 inline-block rounded-full bg-slate-100/80 px-3 py-1 text-xs font-medium text-slate-500">
                    {item.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="relative border-t border-slate-100/60 bg-surface-50 py-24">
        <div className="absolute inset-0 dot-pattern opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mb-3 inline-block rounded-full bg-accent-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-600">Benefits</span>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Why CredLane?</h2>
          </div>
          <div className="mx-auto mt-12 grid max-w-4xl gap-4 md:grid-cols-2">
            {[
              "AI-generated verified profile that employers trust",
              "Real skill validation — not self-reported claims",
              "Personalised AI report with growth recommendations",
              "Discoverable to employers seeking verified talent",
              "Free retakes to improve your score over time",
              "Minor assessments to boost your profile with badges",
            ].map((benefit, i) => (
              <div
                key={i}
                className="glass-card flex items-start gap-3.5 rounded-2xl p-5 transition-all"
              >
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-accent-100">
                  <CheckCircle2 size={15} className="text-accent-600" />
                </div>
                <span className="text-sm font-medium leading-relaxed text-slate-600">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-slate-100/60 bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 py-20">
        <div className="absolute inset-0">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent-400/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">Ready to prove what you can do?</h2>
          <p className="mt-4 text-lg text-brand-200">
            Join CredLane today and let your verified skills speak for themselves.
          </p>
          <Link
            href="/signup"
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-bold text-brand-700 shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
          >
            Create Your Account
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/60 bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 text-center text-sm text-slate-400 sm:px-6 lg:px-8">
          &copy; {new Date().getFullYear()} CredLane. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
