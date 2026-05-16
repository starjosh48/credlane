"use client";

import { useUser } from "@/context/UserContext";
import EmptyState from "@/components/ui/EmptyState";
import ResourcesPreview from "./ResourcesPreview";
import { FileText, BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function AIReportTab() {
  const { user } = useUser();
  if (!user) return null;

  // New or Incomplete — empty state
  if (user.state === "new" || user.state === "incomplete") {
    return (
      <EmptyState
        message="Your AI report will be available once your Main Assessment score is calculated."
        icon={<FileText size={24} className="text-slate-400" />}
      />
    );
  }

  const report = user.aiReport;
  if (!report) {
    return <EmptyState message="No AI report available yet." />;
  }

  const isEmerging = user.state === "emerging";

  return (
    <div className="space-y-6">
      {/* Report header */}
      <div className="card-elevated p-6">
        <div className="mb-4 flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-2xl ${
              isEmerging ? "bg-amber-100" : "bg-emerald-100"
            }`}
          >
            <FileText size={20} className={isEmerging ? "text-amber-600" : "text-emerald-600"} />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {isEmerging ? "Your Growth Report" : "Your Strengths Report"}
            </h2>
            <p className="text-sm text-slate-500">AI-generated based on your assessment data</p>
          </div>
        </div>
        <div className="rounded-xl bg-surface-50/80 p-5 backdrop-blur-sm">
          <p className="text-sm leading-relaxed text-slate-700">{report.summary}</p>
        </div>
      </div>

      {/* Report sections */}
      {report.sections.map((section, i) => (
        <div key={i} className="card-elevated p-6">
          <h3 className="mb-3 font-semibold text-slate-900">{section.title}</h3>
          <p className="text-sm leading-relaxed text-slate-600">{section.content}</p>
        </div>
      ))}

      {/* Resources */}
      {report.resources.length > 0 && <ResourcesPreview resources={report.resources} />}

      {/* Link to full resources */}
      <div className="flex justify-center">
        <Link
          href="/resources"
          className="btn-secondary flex items-center gap-2 px-6 py-2.5 text-sm"
        >
          <BookOpen size={16} />
          View All Resources
          <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}
