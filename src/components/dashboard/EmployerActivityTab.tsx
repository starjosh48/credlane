"use client";

import { useUser } from "@/context/UserContext";
import EmptyState from "@/components/ui/EmptyState";
import { Users, Eye, Search, MessageSquare, Activity } from "lucide-react";

export default function EmployerActivityTab() {
  const { user } = useUser();
  if (!user) return null;

  const hasActivity =
    user.employerContacts > 0 ||
    user.recommendationsThisWeek > 0 ||
    user.profileViewsThisWeek > 0 ||
    user.searchAppearancesThisWeek > 0;

  if (!hasActivity) {
    return (
      <EmptyState
        message="Your profile is live and discoverable. Employer activity will appear here once employers start engaging with your profile."
        icon={<Activity size={24} className="text-slate-400" />}
      />
    );
  }

  const stats = [
    {
      label: "Employer Contacts",
      value: user.employerContacts,
      icon: <MessageSquare size={20} className="text-brand-600" />,
      bgColor: "bg-brand-50",
      description: "Total contacts made by employers",
    },
    {
      label: "Recommended This Week",
      value: user.recommendationsThisWeek,
      icon: <Users size={20} className="text-emerald-600" />,
      bgColor: "bg-emerald-50",
      description: "Times recommended to employers",
    },
    {
      label: "Profile Views",
      value: user.profileViewsThisWeek,
      icon: <Eye size={20} className="text-purple-600" />,
      bgColor: "bg-purple-50",
      description: "Profile views this week",
    },
    {
      label: "Search Appearances",
      value: user.searchAppearancesThisWeek,
      icon: <Search size={20} className="text-amber-600" />,
      bgColor: "bg-amber-50",
      description: "Times appeared in employer search",
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-bold text-slate-900">Employer Activity</h2>
        <p className="text-sm text-slate-500">See how employers are engaging with your profile</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="card-elevated p-6"
          >
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.bgColor}`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-sm font-medium text-slate-600">{stat.label}</p>
                <p className="text-xs text-slate-400">{stat.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
