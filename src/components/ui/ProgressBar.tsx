import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  colorClass?: string;
  height?: string;
}

export default function ProgressBar({
  value,
  colorClass = "bg-brand-600",
  height = "h-2",
}: ProgressBarProps) {
  return (
    <div className={`${height} w-full overflow-hidden rounded-full bg-slate-200`}>
      <div
        className={cn("h-full rounded-full transition-all duration-700", colorClass)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
