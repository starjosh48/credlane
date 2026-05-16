import { getInitials } from "@/lib/utils";
import { User } from "@/lib/types";
import { CheckCircle2, Shield } from "lucide-react";

interface VerifiedStatusCardProps {
  user: User;
}

export default function VerifiedStatusCard({ user }: VerifiedStatusCardProps) {
  return (
    <div className="card-elevated p-6">
      <h3 className="mb-4 text-lg font-bold text-slate-900">Verified Status</h3>
      <div className="flex items-center gap-5">
        {/* Avatar */}
        <div className="relative">
          {user.photo ? (
            <img src={user.photo} alt="" className="h-20 w-20 rounded-2xl object-cover" />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-brand-100/80 text-xl font-bold text-brand-700">
              {getInitials(user.firstName, user.lastName)}
            </div>
          )}
          <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 shadow-sm ring-2 ring-white">
            <CheckCircle2 size={14} className="text-white" />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1">
          <h4 className="text-lg font-bold text-slate-900">
            {user.firstName} {user.lastName}
          </h4>
          <p className="text-sm text-slate-500">
            {user.track} • {user.specialization}
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <Shield size={12} />
              Job Ready
            </span>
            <span className="rounded-full bg-brand-100 px-2.5 py-1 text-xs font-semibold capitalize text-brand-700">
              {user.validatedLevel}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
              {user.mainAssessmentScore}% Score
            </span>
            {user.verifiedBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1 rounded-full bg-purple-100 px-2.5 py-1 text-xs font-semibold text-purple-700"
              >
                <CheckCircle2 size={10} />
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
