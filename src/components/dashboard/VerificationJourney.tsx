import { CheckCircle2, Circle } from "lucide-react";

interface Milestone {
  label: string;
  complete: boolean;
}

interface VerificationJourneyProps {
  milestones: Milestone[];
}

export default function VerificationJourney({ milestones }: VerificationJourneyProps) {
  return (
    <div className="card-elevated p-6">
      <h3 className="mb-6 text-lg font-bold text-slate-900">Verification Journey</h3>
      <div className="flex items-center justify-between">
        {milestones.map((m, i) => (
          <div key={m.label} className="flex items-center">
            <div className="flex flex-col items-center">
              {m.complete ? (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 shadow-sm">
                  <CheckCircle2 size={20} className="text-emerald-600" />
                </div>
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
                  <Circle size={20} className="text-slate-400" />
                </div>
              )}
              <span
                className={`mt-2 max-w-[100px] text-center text-xs font-medium ${
                  m.complete ? "text-emerald-700" : "text-slate-400"
                }`}
              >
                {m.label}
              </span>
            </div>
            {i < milestones.length - 1 && (
              <div
                className={`mx-2 h-0.5 w-8 sm:w-12 md:w-16 lg:w-24 ${
                  milestones[i + 1].complete ? "bg-emerald-300" : "bg-slate-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
