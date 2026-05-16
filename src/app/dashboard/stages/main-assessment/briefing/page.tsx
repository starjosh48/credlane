"use client";

import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import {
  AlertTriangle,
  Clock,
  Monitor,
  Wifi,
  Shield,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

export default function PreAssessmentBriefingPage() {
  const { user } = useUser();
  const router = useRouter();

  if (!user) {
    router.push("/login");
    return null;
  }

  if (!user.stage2Complete) {
    router.push("/dashboard");
    return null;
  }

  const rules = [
    {
      icon: <Clock size={20} className="text-amber-600" />,
      title: "Time Limit: 20–35 minutes",
      description: "The timer starts immediately once you confirm. You must complete the assessment in one sitting.",
    },
    {
      icon: <Monitor size={20} className="text-red-500" />,
      title: "Tab Switching = Violation",
      description:
        "Switching tabs or losing window focus will trigger a violation. 3 violations will auto-logout you and void the attempt.",
    },
    {
      icon: <AlertTriangle size={20} className="text-red-500" />,
      title: "Voided Attempt = 14-Day Gate",
      description:
        "A voided attempt due to violations still triggers the 14-day retake cooldown period.",
    },
    {
      icon: <Wifi size={20} className="text-blue-500" />,
      title: "Stable Internet Required",
      description:
        "Ensure you have a stable internet connection before starting. Disconnections may affect your attempt.",
    },
    {
      icon: <Shield size={20} className="text-brand-600" />,
      title: "No Progress Saving",
      description:
        "This assessment must be completed in one sitting. You cannot save and resume later.",
    },
  ];

  return (
    <div className="min-h-screen bg-surface-50">
      <div className="mx-auto max-w-2xl px-4 py-12">
        <button
          onClick={() => router.push("/dashboard")}
          className="mb-6 flex items-center gap-1 text-sm font-medium text-slate-500 transition hover:text-brand-600"
        >
          <ArrowLeft size={16} />
          Back to Dashboard
        </button>

        <div className="card-elevated overflow-hidden">
          {/* Header */}
          <div className="border-b border-slate-100/60 bg-gradient-to-r from-brand-50/80 to-white px-8 py-6">
            <h1 className="text-2xl font-bold text-slate-900">Main Assessment Briefing</h1>
            <p className="mt-1 text-sm text-slate-500">
              Please read the following carefully before starting.
            </p>
          </div>

          {/* Rules */}
          <div className="space-y-0 divide-y divide-slate-100 px-8">
            {rules.map((rule, i) => (
              <div key={i} className="flex gap-4 py-5">
                <div className="flex-shrink-0 pt-0.5">{rule.icon}</div>
                <div>
                  <h3 className="font-semibold text-slate-900">{rule.title}</h3>
                  <p className="mt-1 text-sm text-slate-500">{rule.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Warning box */}
          <div className="mx-8 my-6 rounded-xl border border-red-200/60 bg-red-50/80 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle size={18} className="mt-0.5 flex-shrink-0 text-red-500" />
              <div>
                <p className="text-sm font-semibold text-red-800">
                  3 violations = Auto logout + Voided attempt
                </p>
                <p className="mt-1 text-xs text-red-600">
                  This applies to tab switching, focus loss, or any suspicious activity. Voided
                  attempts trigger the 14-day retake gate.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="px-8 pb-8">
            <button
              onClick={() => router.push("/dashboard/stages/main-assessment")}
              className="btn-primary flex w-full items-center justify-center gap-2 py-4 text-base"
            >
              I&apos;m Ready, Start Assessment
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
