import { Shield, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";

interface SuccessHeroProps {
  score: number;
  firstName: string;
}

export default function SuccessHero({ score, firstName }: SuccessHeroProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-200/60 bg-gradient-to-br from-emerald-50 via-emerald-50/50 to-brand-50 p-8">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-emerald-200/30 blur-2xl animate-float" />
      <div className="absolute -bottom-4 -left-4 h-24 w-24 rounded-full bg-brand-200/30 blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      <div className="relative">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 shadow-sm">
            <Shield size={24} className="text-emerald-600" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-emerald-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
                Job Ready
              </span>
              <CheckCircle2 size={16} className="text-emerald-600" />
            </div>
            <p className="mt-0.5 text-sm text-slate-600">Verified Score: {score}%</p>
          </div>
        </div>
        <h2 className="mt-4 text-2xl font-bold text-slate-900">
          Congratulations, {firstName}! <Sparkles size={20} className="inline text-amber-500" />
        </h2>
        <p className="mt-2 max-w-lg text-sm text-slate-600">
          You&apos;ve been verified as Job Ready. Your profile is now discoverable by employers.
          Your verified credentials speak for themselves.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/profile/usr_jr_004"
            className="btn-primary inline-flex items-center gap-2 px-5 py-2.5 text-sm"
          >
            View Verified Profile
          </Link>
        </div>
      </div>
    </div>
  );
}
