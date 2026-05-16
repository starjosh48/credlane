"use client";

import Link from "next/link";
import { Lock, Clock, CheckCircle2, ArrowRight, Play } from "lucide-react";
import { StageStatus } from "@/lib/types";

interface StageCardProps {
  step: number;
  title: string;
  description: string;
  estimatedTime: string;
  status: StageStatus;
  href: string;
}

export default function StageCard({ step, title, description, estimatedTime, status, href }: StageCardProps) {
  const isLocked = status === "locked";
  const isComplete = status === "complete";
  const isActive = status === "active" || status === "in-progress";

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
        isLocked
          ? "border-slate-200/60 bg-slate-50/80 opacity-60"
          : isComplete
          ? "border-emerald-200/60 bg-gradient-to-br from-emerald-50/80 to-emerald-50/30"
          : "card-elevated"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          {/* Step number / status icon */}
          <div
            className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl text-sm font-bold transition-transform duration-300 ${
              isComplete
                ? "bg-emerald-100 text-emerald-600"
                : isLocked
                ? "bg-slate-200 text-slate-400"
                : "bg-brand-100 text-brand-600"
            }`}
          >
            {isComplete ? <CheckCircle2 size={20} /> : isLocked ? <Lock size={16} /> : step}
          </div>
          <div className="flex-1">
            <h3 className={`font-semibold ${isLocked ? "text-slate-400" : "text-slate-900"}`}>
              {title}
            </h3>
            <p className={`mt-1 text-sm ${isLocked ? "text-slate-400" : "text-slate-500"}`}>
              {description}
            </p>
            <div className="mt-3 flex items-center gap-3">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
                  isComplete
                    ? "bg-emerald-100/80 text-emerald-700"
                    : isLocked
                    ? "bg-slate-100/80 text-slate-400"
                    : "bg-brand-50/80 text-brand-700"
                }`}
              >
                <Clock size={12} />
                {estimatedTime}
              </span>
              {isComplete && (
                <span className="text-xs font-medium text-emerald-600">Completed</span>
              )}
              {status === "in-progress" && (
                <span className="text-xs font-medium text-amber-600">In Progress</span>
              )}
            </div>
          </div>
        </div>

        {/* Action */}
        {isActive && (
          <Link
            href={href}
            className="btn-primary flex items-center gap-1.5 px-4 py-2 text-sm"
          >
            {status === "in-progress" ? "Continue" : "Start"}
            {status === "in-progress" ? <ArrowRight size={14} /> : <Play size={14} />}
          </Link>
        )}
        {isLocked && (
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-200">
            <Lock size={14} className="text-slate-400" />
          </div>
        )}
        {isComplete && (
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
            <CheckCircle2 size={16} className="text-emerald-600" />
          </div>
        )}
      </div>
    </div>
  );
}
