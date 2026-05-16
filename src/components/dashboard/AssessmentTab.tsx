"use client";

import { useUser } from "@/context/UserContext";
import StageCard from "./StageCard";
import RetakeGateHero from "./RetakeGateHero";
import SuccessHero from "./SuccessHero";
import ScoreBreakdown from "./ScoreBreakdown";
import VerifiedStatusCard from "./VerifiedStatusCard";
import VerificationJourney from "./VerificationJourney";
import MinorAssessmentsSection from "./MinorAssessments";
import ResourcesPreview from "./ResourcesPreview";
import { StageStatus } from "@/lib/types";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AssessmentTab() {
  const { user } = useUser();
  if (!user) return null;

  const getStage1Status = (): StageStatus => {
    if (user.stage1Complete) return "complete";
    if (user.stage1Progress > 0) return "in-progress";
    return "active";
  };

  const getStage2Status = (): StageStatus => {
    if (user.stage2Complete) return "complete";
    if (user.stage1Complete) return "active";
    return "locked";
  };

  const getStage3Status = (): StageStatus => {
    if (user.stage3Complete) return "complete";
    if (user.stage2Complete) return "active";
    return "locked";
  };

  // ── New User ──────────────────────────────────────────────────────
  if (user.state === "new") {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome, <span className="gradient-text">{user.firstName}</span>!</h1>
          <p className="mt-1 text-slate-500">
            Complete these three stages to earn your verified profile and become discoverable to
            employers.
          </p>
        </div>
        <div className="space-y-4">
          <StageCard
            step={1}
            title="Get to Know Me"
            description="Tell us about your specialization, tools, experience level, and work preferences."
            estimatedTime="5–10 mins"
            status={getStage1Status()}
            href="/dashboard/stages/get-to-know-me"
          />
          <StageCard
            step={2}
            title="Skill Evaluation"
            description="We evaluate your claims and assign a validated experience level."
            estimatedTime="15–20 mins"
            status={getStage2Status()}
            href="/dashboard/stages/skill-evaluation"
          />
          <StageCard
            step={3}
            title="Main Assessment"
            description="A deep skills assessment that generates your verified score and AI report."
            estimatedTime="20–35 mins"
            status={getStage3Status()}
            href="/dashboard/stages/main-assessment/briefing"
          />
        </div>
      </div>
    );
  }

  // ── Incomplete User ───────────────────────────────────────────────
  if (user.state === "incomplete") {
    const currentStage = !user.stage1Complete
      ? { label: "Get to Know Me", href: "/dashboard/stages/get-to-know-me" }
      : !user.stage2Complete
      ? { label: "Skill Evaluation", href: "/dashboard/stages/skill-evaluation" }
      : { label: "Main Assessment", href: "/dashboard/stages/main-assessment/briefing" };

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, <span className="gradient-text">{user.firstName}</span>!</h1>
          <p className="mt-1 text-slate-500">Continue where you left off.</p>
        </div>

        {/* Continue prompt */}
        <div className="flex items-center justify-between rounded-2xl border border-brand-200/60 bg-gradient-to-r from-brand-50/80 to-brand-50/30 p-6 backdrop-blur-sm">
          <div>
            <p className="text-sm font-medium text-brand-600">Continue your journey</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900">{currentStage.label}</h3>
          </div>
          <Link
            href={currentStage.href}
            className="btn-primary flex items-center gap-2 px-5 py-2.5 text-sm"
          >
            Continue <ArrowRight size={16} />
          </Link>
        </div>

        <div className="space-y-4">
          <StageCard
            step={1}
            title="Get to Know Me"
            description="Tell us about your specialization, tools, experience level, and work preferences."
            estimatedTime="5–10 mins"
            status={getStage1Status()}
            href="/dashboard/stages/get-to-know-me"
          />
          <StageCard
            step={2}
            title="Skill Evaluation"
            description="We evaluate your claims and assign a validated experience level."
            estimatedTime="15–20 mins"
            status={getStage2Status()}
            href="/dashboard/stages/skill-evaluation"
          />
          <StageCard
            step={3}
            title="Main Assessment"
            description="A deep skills assessment that generates your verified score and AI report."
            estimatedTime="20–35 mins"
            status={getStage3Status()}
            href="/dashboard/stages/main-assessment/briefing"
          />
        </div>
      </div>
    );
  }

  // ── Emerging User ─────────────────────────────────────────────────
  if (user.state === "emerging") {
    return (
      <div className="space-y-6">
        <RetakeGateHero
          tier="Emerging"
          score={user.mainAssessmentScore || 0}
          nextRetakeDate={user.nextRetakeDate || ""}
        />

        <ScoreBreakdown
          overallScore={user.mainAssessmentScore || 0}
          strengths={user.strengths}
          professionalSkills={user.professionalSkills}
          softSkills={user.softSkills}
        />

        {user.aiReport && <ResourcesPreview resources={user.aiReport.resources} />}

        {/* Main Assessment card greyed out during gate */}
        <div className="opacity-50">
          <StageCard
            step={3}
            title="Main Assessment"
            description="Retake available when the cooldown period expires."
            estimatedTime="20–35 mins"
            status="locked"
            href="/dashboard/stages/main-assessment/briefing"
          />
        </div>

        {/* Optional Stage 2 redo */}
        <div className="glass-card rounded-xl p-4">
          <p className="text-sm text-slate-600">
            Want to redo your Skill Evaluation before your next attempt?{" "}
            <Link href="/dashboard/stages/skill-evaluation" className="font-medium text-brand-600 hover:underline">
              Retake Stage 2
            </Link>
          </p>
        </div>

        <MinorAssessmentsSection assessments={user.minorAssessments} />
      </div>
    );
  }

  // ── Job Ready User ────────────────────────────────────────────────
  if (user.state === "job-ready") {
    return (
      <div className="space-y-6">
        <SuccessHero score={user.mainAssessmentScore || 0} firstName={user.firstName} />

        <VerifiedStatusCard user={user} />

        <ScoreBreakdown
          overallScore={user.mainAssessmentScore || 0}
          strengths={user.strengths}
          professionalSkills={user.professionalSkills}
          softSkills={user.softSkills}
        />

        <VerificationJourney
          milestones={[
            { label: "Get to Know Me", complete: user.stage1Complete },
            { label: "Skill Evaluation", complete: user.stage2Complete },
            { label: "Main Assessment", complete: user.stage3Complete },
            { label: "Score 75%+", complete: (user.mainAssessmentScore || 0) >= 75 },
            { label: "Verified Profile", complete: true },
          ]}
        />

        <MinorAssessmentsSection assessments={user.minorAssessments} heading="Boost Your Profile" />
      </div>
    );
  }

  return null;
}
