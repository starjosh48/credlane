"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { getInitials, getScoreBarColor } from "@/lib/utils";
import ProgressBar from "@/components/ui/ProgressBar";
import {
  CheckCircle2,
  Shield,
  Share2,
  Copy,
  MapPin,
  Briefcase,
  Sparkles,
  QrCode,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";

export default function VerifiedProfilePage() {
  const { user } = useUser();
  const router = useRouter();
  const [viewMode, setViewMode] = useState<"candidate" | "employer">("candidate");
  const [copied, setCopied] = useState(false);

  if (!user || user.state !== "job-ready") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-50">
        <div className="text-center">
          <Shield size={48} className="mx-auto mb-4 text-slate-300" />
          <h2 className="text-lg font-bold text-slate-900">Profile Not Available</h2>
          <p className="mt-2 text-sm text-slate-500">
            Verified profiles are only available for Job Ready candidates.
          </p>
          <button
            onClick={() => router.push("/dashboard")}
            className="btn-primary mt-6 px-6 py-2.5 text-sm"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!user.stage1Complete) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-50">
        <div className="text-center">
          <Shield size={48} className="mx-auto mb-4 text-slate-300" />
          <h2 className="text-lg font-bold text-slate-900">Profile Incomplete</h2>
          <p className="mt-2 text-sm text-slate-500">
            Complete Stage 1 (Get to Know Me) to unlock your verified profile.
          </p>
          <button
            onClick={() => router.push("/dashboard")}
            className="btn-primary mt-6 px-6 py-2.5 text-sm"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  const profileUrl = `https://credlane.com/profile/${user.id}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(profileUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/dashboard")}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            >
              <ArrowLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
                C
              </div>
              <span className="text-lg font-bold text-slate-900">CredLane</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {/* View mode toggle */}
            <div className="hidden rounded-lg border border-slate-200 p-0.5 sm:flex">
              <button
                onClick={() => setViewMode("candidate")}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  viewMode === "candidate" ? "bg-brand-600 text-white" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Candidate View
              </button>
              <button
                onClick={() => setViewMode("employer")}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  viewMode === "employer" ? "bg-brand-600 text-white" : "text-slate-500 hover:text-slate-700"
                }`}
              >
                Employer View
              </button>
            </div>
            {viewMode === "candidate" ? (
              <button
                onClick={handleCopy}
                className="btn-primary flex items-center gap-2 px-4 py-2 text-sm"
              >
                {copied ? <CheckCircle2 size={14} /> : <Share2 size={14} />}
                {copied ? "Copied!" : "Share Profile"}
              </button>
            ) : (
              <button className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 hover:shadow-md">
                <Briefcase size={14} />
                Contact Candidate
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Candidate view banner */}
      {viewMode === "candidate" && (
        <div className="border-b border-blue-200 bg-blue-50 py-2.5 text-center text-sm font-medium text-blue-700">
          This is how employers see your profile.
        </div>
      )}

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Hero Card */}
        <div className="mb-6 card-elevated p-8">
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Left side */}
            <div className="flex-1">
              <div className="flex items-start gap-5">
                {/* Photo */}
                <div className="relative">
                  {user.photo ? (
                    <img src={user.photo} alt="" className="h-24 w-24 rounded-2xl object-cover" />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-brand-100 text-2xl font-bold text-brand-700">
                      {getInitials(user.firstName, user.lastName)}
                    </div>
                  )}
                  <div className="absolute -bottom-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 ring-3 ring-white">
                    <CheckCircle2 size={16} className="text-white" />
                  </div>
                </div>

                <div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    {user.firstName} {user.lastName}
                  </h1>
                  <p className="text-slate-600">
                    {user.specialization} • {user.track}
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-brand-100 px-3 py-0.5 text-xs font-bold capitalize text-brand-700">
                    {user.validatedLevel} Level
                  </span>
                </div>
              </div>

              {/* Status pills */}
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <Shield size={12} />
                  Job Ready
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                  <MapPin size={12} />
                  {user.availability === "open" ? "Open to Work" : "Not Available"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold capitalize text-purple-700">
                  <Briefcase size={12} />
                  {user.workPreference}
                </span>
              </div>

              {/* Stack tags */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {(user.tools || []).map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* Verified skills */}
              {user.verifiedBadges.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {user.verifiedBadges.map((badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700"
                    >
                      <CheckCircle2 size={10} />
                      {badge}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Right side — AI summary */}
            <div className="lg:w-2/5">
              <div className="rounded-xl bg-surface-50/80 p-5 backdrop-blur-sm">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-600">
                  <Sparkles size={12} />
                  AI Summary
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{user.aiSummary}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* Score & Tier */}
            <div className="card-elevated p-6">
              <h3 className="mb-4 text-lg font-bold text-slate-900">Assessment Score</h3>
              <div className="flex items-center gap-6">
                <div className="relative">
                  <svg className="score-ring h-28 w-28" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#e2e8f0" strokeWidth="10" />
                    <circle
                      cx="60" cy="60" r="50" fill="none"
                      stroke="#10b981" strokeWidth="10" strokeLinecap="round"
                      strokeDasharray={`${((user.mainAssessmentScore || 0) / 100) * 314.16} 314.16`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-slate-900">{user.mainAssessmentScore}%</span>
                  </div>
                </div>
                <div>
                  <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">
                    Job Ready
                  </span>
                  <p className="mt-2 text-sm text-slate-500">
                    Scored above 75% threshold, confirming verified job-ready status.
                  </p>
                </div>
              </div>
            </div>

            {/* Key Strengths */}
            <div className="card-elevated p-6">
              <h3 className="mb-4 text-lg font-bold text-slate-900">Key Strengths</h3>
              <div className="space-y-4">
                {user.strengths.map((s) => (
                  <div key={s.name}>
                    <div className="mb-1.5 flex justify-between">
                      <span className="text-sm font-medium text-slate-700">{s.name}</span>
                      <span className="text-sm font-bold text-slate-900">{s.score}%</span>
                    </div>
                    <ProgressBar value={s.score} colorClass={getScoreBarColor(s.score)} height="h-2.5" />
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="card-elevated p-6">
              <h3 className="mb-4 text-lg font-bold text-slate-900">Skills</h3>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h4 className="mb-3 text-sm font-semibold text-slate-600">Professional Skills</h4>
                  <div className="space-y-3">
                    {user.professionalSkills.map((s) => (
                      <div key={s.name}>
                        <div className="mb-1 flex justify-between">
                          <span className="text-sm text-slate-600">{s.name}</span>
                          <span className="text-sm font-semibold text-slate-900">{s.score}%</span>
                        </div>
                        <ProgressBar value={s.score} colorClass={getScoreBarColor(s.score)} />
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="mb-3 text-sm font-semibold text-slate-600">Soft Skills & Working Style</h4>
                  <div className="space-y-3">
                    {user.softSkills.map((s) => (
                      <div key={s.name}>
                        <div className="mb-1 flex justify-between">
                          <span className="text-sm text-slate-600">{s.name}</span>
                          <span className="text-sm font-semibold text-slate-900">{s.score}%</span>
                        </div>
                        <ProgressBar value={s.score} colorClass={getScoreBarColor(s.score)} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* QR Code / Verification */}
            <div className="card-elevated p-6 text-center">
              <h3 className="mb-4 text-lg font-bold text-slate-900">Scan to Verify</h3>
              <div className="mx-auto mb-4 flex h-40 w-40 items-center justify-center rounded-xl bg-slate-100">
                <QrCode size={80} className="text-slate-400" />
              </div>
              <p className="text-xs text-slate-500">
                Scan to confirm this profile is live and verified by CredLane
              </p>
              <div className="mt-4">
                <button
                  onClick={handleCopy}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  {copied ? <CheckCircle2 size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  {copied ? "Link Copied!" : "Copy Profile Link"}
                </button>
              </div>
            </div>

            {/* Quick stats */}
            <div className="card-elevated p-6">
              <h3 className="mb-4 text-sm font-semibold text-slate-600">Profile Details</h3>
              <dl className="space-y-3">
                <div className="flex justify-between">
                  <dt className="text-sm text-slate-500">Region</dt>
                  <dd className="text-sm font-medium text-slate-900">{user.region}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm text-slate-500">Education</dt>
                  <dd className="text-sm font-medium text-slate-900">{user.educationLevel}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm text-slate-500">Track</dt>
                  <dd className="text-sm font-medium text-slate-900">{user.track}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm text-slate-500">Specialization</dt>
                  <dd className="text-sm font-medium text-slate-900">{user.specialization}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm text-slate-500">Validated Level</dt>
                  <dd className="text-sm font-medium capitalize text-slate-900">{user.validatedLevel}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
