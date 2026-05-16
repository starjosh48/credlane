import { Resource } from "@/lib/types";
import Link from "next/link";
import { BookOpen, ExternalLink, ArrowRight } from "lucide-react";

interface ResourcesPreviewProps {
  resources: Resource[];
}

export default function ResourcesPreview({ resources }: ResourcesPreviewProps) {
  if (resources.length === 0) return null;

  return (
    <div className="card-elevated p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <BookOpen size={18} className="text-brand-600" />
          Resources for You
        </h3>
        <Link
          href="/resources"
          className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          View All <ArrowRight size={14} />
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {resources.slice(0, 3).map((resource) => (
          <a
            key={resource.id}
            href={resource.link}
            className="group rounded-xl border border-slate-100/60 bg-surface-50/50 p-4 transition-all hover:border-brand-200/60 hover:bg-brand-50/30 hover:shadow-sm"
          >
            <span className="mb-2 inline-block rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-700">
              {resource.category}
            </span>
            <h4 className="mb-1 text-sm font-semibold text-slate-900 group-hover:text-brand-700">
              {resource.title}
            </h4>
            <p className="text-xs text-slate-500">{resource.description}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-brand-600">
              Learn more <ExternalLink size={10} />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
