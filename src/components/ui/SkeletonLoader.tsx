export function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6">
      <div className="mb-4 h-4 w-24 rounded bg-slate-200" />
      <div className="mb-3 h-6 w-48 rounded bg-slate-200" />
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-slate-100" />
        <div className="h-3 w-3/4 rounded bg-slate-100" />
      </div>
    </div>
  );
}

export function SkeletonLine({ width = "w-full" }: { width?: string }) {
  return <div className={`animate-pulse h-4 ${width} rounded bg-slate-200`} />;
}

export function SkeletonAvatar() {
  return <div className="animate-pulse h-12 w-12 rounded-full bg-slate-200" />;
}
