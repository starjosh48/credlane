"use client";

import { useEffect, useState } from "react";
import { getRetakeCountdown } from "@/lib/utils";
import { Clock, TrendingUp, AlertCircle } from "lucide-react";

interface RetakeGateHeroProps {
  tier: string;
  score: number;
  nextRetakeDate: string;
}

export default function RetakeGateHero({ tier, score, nextRetakeDate }: RetakeGateHeroProps) {
  const [countdown, setCountdown] = useState(getRetakeCountdown(nextRetakeDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(getRetakeCountdown(nextRetakeDate));
    }, 60000);
    return () => clearInterval(interval);
  }, [nextRetakeDate]);

  return (
    <div className="overflow-hidden rounded-2xl border border-amber-200/60 bg-gradient-to-br from-amber-50 to-orange-50/80 p-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-full bg-amber-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
              {tier}
            </span>
            <span className="text-sm text-amber-700">Score: {score}%</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            {countdown.expired ? "Retake Available!" : "Your next attempt is coming up"}
          </h2>
          <p className="mt-2 max-w-lg text-sm text-slate-600">
            {countdown.expired
              ? "Your retake gate has expired. You can now retake the Main Assessment to improve your score."
              : "Keep preparing while you wait. Use the resources below to strengthen your weak areas and come back stronger."}
          </p>
        </div>

        {/* Countdown */}
        {!countdown.expired ? (
          <div className="flex gap-4">
            {[
              { value: countdown.days, label: "Days" },
              { value: countdown.hours, label: "Hours" },
              { value: countdown.minutes, label: "Mins" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-2xl bg-white/80 px-5 py-4 shadow-card backdrop-blur-sm"
              >
                <span className="text-3xl font-bold text-amber-700">
                  {String(item.value).padStart(2, "0")}
                </span>
                <span className="text-xs font-medium text-slate-500">{item.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-xl bg-emerald-100 px-5 py-4">
            <TrendingUp size={20} className="text-emerald-600" />
            <span className="font-semibold text-emerald-700">Ready to retake!</span>
          </div>
        )}
      </div>

      {!countdown.expired && (
        <div className="mt-4 flex items-center gap-2 rounded-xl bg-amber-100/50 px-4 py-2.5 backdrop-blur-sm">
          <AlertCircle size={14} className="text-amber-600" />
          <span className="text-xs text-amber-700">
            14-day cooling period between attempts • Use this time to prepare
          </span>
        </div>
      )}
    </div>
  );
}
