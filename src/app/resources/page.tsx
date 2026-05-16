"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { useUser } from "@/context/UserContext";
import { globalResources } from "@/lib/dummy-data";
import EmptyState from "@/components/ui/EmptyState";
import { SkeletonCard } from "@/components/ui/SkeletonLoader";
import { BookOpen, ExternalLink, Search } from "lucide-react";

export default function ResourcesPage() {
  const { user } = useUser();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Combine global resources with user-specific ones
  const userResources = user?.aiReport?.resources || [];
  const allResources = [...userResources, ...globalResources];

  const categories = ["All", ...Array.from(new Set(allResources.map((r) => r.category)))];

  const filtered = allResources.filter((r) => {
    const matchesSearch =
      searchQuery === "" ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || r.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-surface-50">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Resources</h1>
          <p className="mt-1 text-slate-500">
            Curated learning resources to help you grow and improve.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search resources..."
              className="w-full rounded-xl border border-slate-200/60 bg-white/70 py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder-slate-400 backdrop-blur-sm transition focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-gradient-to-r from-brand-600 to-brand-500 text-white shadow-sm"
                    : "bg-white/80 border border-slate-200/60 text-slate-600 hover:border-brand-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Resource grid */}
        {filtered.length === 0 ? (
          <EmptyState
            message="No resources available yet, check back soon."
            icon={<BookOpen size={24} className="text-slate-400" />}
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((resource) => (
              <a
                key={resource.id}
                href={resource.link}
                className="group card-elevated p-6"
              >
                <div className="mb-3">
                  <span className="inline-block rounded-full bg-brand-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-700">
                    {resource.category}
                  </span>
                </div>
                <h3 className="mb-2 font-semibold text-slate-900 group-hover:text-brand-700">
                  {resource.title}
                </h3>
                <p className="mb-4 text-sm text-slate-500">{resource.description}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 group-hover:text-brand-700">
                  Learn more <ExternalLink size={12} />
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
