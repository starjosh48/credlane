"use client";

import { useState } from "react";
import { useUser } from "@/context/UserContext";
import { ClipboardCheck, FileText, Briefcase, Activity } from "lucide-react";
import AssessmentTab from "@/components/dashboard/AssessmentTab";
import AIReportTab from "@/components/dashboard/AIReportTab";
import OffersTab from "@/components/dashboard/OffersTab";
import EmployerActivityTab from "@/components/dashboard/EmployerActivityTab";

type Tab = "assessment" | "ai-report" | "offers" | "employer-activity";

export default function DashboardPage() {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState<Tab>("assessment");

  if (!user) return null;

  const isJobReady = user.state === "job-ready";

  const tabs: { id: Tab; label: string; icon: React.ReactNode; visible: boolean }[] = [
    { id: "assessment", label: "Assessment", icon: <ClipboardCheck size={16} />, visible: true },
    { id: "ai-report", label: "AI Report", icon: <FileText size={16} />, visible: true },
    { id: "offers", label: "Offers", icon: <Briefcase size={16} />, visible: isJobReady },
    { id: "employer-activity", label: "Employer Activity", icon: <Activity size={16} />, visible: isJobReady },
  ];

  return (
    <div>
      {/* Tab navigation */}
      <div className="mb-8 border-b border-slate-200/60">
        <div className="flex gap-1 overflow-x-auto">
          {tabs
            .filter((t) => t.visible)
            .map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-5 py-3.5 text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "border-brand-600 text-brand-600"
                    : "border-transparent text-slate-400 hover:border-slate-300 hover:text-slate-600"
                }`}
              >
                {tab.icon}
                {tab.label}
                {tab.id === "offers" && user.offers.filter((o) => o.status === "pending").length > 0 && (
                  <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-brand-500 px-1.5 text-[10px] font-bold text-white shadow-sm">
                    {user.offers.filter((o) => o.status === "pending").length}
                  </span>
                )}
              </button>
            ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="animate-fade-in">
        {activeTab === "assessment" && <AssessmentTab />}
        {activeTab === "ai-report" && <AIReportTab />}
        {activeTab === "offers" && <OffersTab />}
        {activeTab === "employer-activity" && <EmployerActivityTab />}
      </div>
    </div>
  );
}
