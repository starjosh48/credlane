import { MinorAssessment } from "@/lib/types";
import EmptyState from "@/components/ui/EmptyState";
import { Clock, Play, CheckCircle2, RefreshCw, Star } from "lucide-react";
import Link from "next/link";

interface MinorAssessmentsSectionProps {
  assessments: MinorAssessment[];
  heading?: string;
}

export default function MinorAssessmentsSection({
  assessments,
  heading = "Recommended for You",
}: MinorAssessmentsSectionProps) {
  if (assessments.length === 0) {
    return (
      <div>
        <h3 className="mb-4 text-lg font-bold text-slate-900">{heading}</h3>
        <EmptyState message="No recommendations yet. Complete your profile and assessment to unlock personalised challenges." />
      </div>
    );
  }

  const typeColors: Record<string, string> = {
    language: "bg-blue-100 text-blue-700",
    specialization: "bg-purple-100 text-purple-700",
    "soft-skill": "bg-amber-100 text-amber-700",
  };

  const typeLabels: Record<string, string> = {
    language: "Language",
    specialization: "Specialization",
    "soft-skill": "Soft Skill",
  };

  return (
    <div>
      <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
        <Star size={18} className="text-amber-500" />
        {heading}
      </h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {assessments.map((assessment) => (
          <div
            key={assessment.id}
            className="card-elevated p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${typeColors[assessment.type]}`}>
                {typeLabels[assessment.type]}
              </span>
              {assessment.passed && (
                <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                  <CheckCircle2 size={12} /> Passed
                </span>
              )}
            </div>
            <h4 className="mb-1 font-semibold text-slate-900">{assessment.title}</h4>
            <p className="mb-4 text-sm text-slate-500">{assessment.description}</p>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-xs text-slate-400">
                <Clock size={12} />
                {assessment.estimatedTime}
              </span>
              {assessment.passed ? (
                <button className="flex items-center gap-1 rounded-xl border border-slate-200/60 px-3 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-50">
                  <RefreshCw size={12} />
                  Retake
                </button>
              ) : (
                <button className="btn-primary flex items-center gap-1 px-3 py-1.5 text-xs">
                  <Play size={12} />
                  Start
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
