import { SkillScore } from "@/lib/types";
import { getScoreBarColor } from "@/lib/utils";
import ProgressBar from "@/components/ui/ProgressBar";

interface ScoreBreakdownProps {
  overallScore: number;
  strengths: SkillScore[];
  professionalSkills: SkillScore[];
  softSkills: SkillScore[];
}

export default function ScoreBreakdown({
  overallScore,
  strengths,
  professionalSkills,
  softSkills,
}: ScoreBreakdownProps) {
  return (
    <div className="card-elevated p-6">
      <h3 className="mb-6 text-lg font-bold text-slate-900">Score Breakdown</h3>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Overall score ring */}
        <div className="flex flex-col items-center justify-center">
          <div className="relative">
            <svg className="score-ring h-36 w-36" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="10"
              />
              <circle
                cx="60"
                cy="60"
                r="50"
                fill="none"
                stroke={overallScore >= 75 ? "#10b981" : overallScore >= 50 ? "#f59e0b" : "#ef4444"}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={`${(overallScore / 100) * 314.16} 314.16`}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-slate-900">{overallScore}%</span>
              <span className="text-xs text-slate-500">Overall</span>
            </div>
          </div>
          <div className="mt-3 text-center">
            <span
              className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
                overallScore >= 75
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {overallScore >= 75 ? "Job Ready" : "Emerging"}
            </span>
          </div>
        </div>

        {/* Key strengths */}
        <div>
          <h4 className="mb-4 text-sm font-semibold text-slate-700">Key Strengths</h4>
          <div className="space-y-3">
            {strengths.map((skill) => (
              <div key={skill.name}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm text-slate-600">{skill.name}</span>
                  <span className="text-sm font-semibold text-slate-900">{skill.score}%</span>
                </div>
                <ProgressBar value={skill.score} colorClass={getScoreBarColor(skill.score)} />
              </div>
            ))}
          </div>
        </div>

        {/* Professional & soft skills */}
        <div className="space-y-6">
          <div>
            <h4 className="mb-4 text-sm font-semibold text-slate-700">Professional Skills</h4>
            <div className="space-y-3">
              {professionalSkills.slice(0, 3).map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm text-slate-600">{skill.name}</span>
                    <span className="text-sm font-semibold text-slate-900">{skill.score}%</span>
                  </div>
                  <ProgressBar value={skill.score} colorClass={getScoreBarColor(skill.score)} />
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-slate-700">Soft Skills</h4>
            <div className="space-y-3">
              {softSkills.slice(0, 2).map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-sm text-slate-600">{skill.name}</span>
                    <span className="text-sm font-semibold text-slate-900">{skill.score}%</span>
                  </div>
                  <ProgressBar value={skill.score} colorClass={getScoreBarColor(skill.score)} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
