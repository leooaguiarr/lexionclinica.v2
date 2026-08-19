import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function SummaryCard({
  label,
  value,
  note,
  icon: Icon,
  trend,
  className,
}: {
  label: string;
  value: string;
  note?: string;
  icon?: LucideIcon;
  trend?: { value: string; positive?: boolean };
  className?: string;
}) {
  return (
    <div
      className={cn(
        "panel panel-interactive relative overflow-hidden p-4 transition-all duration-200",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          {label}
        </p>
        {Icon && (
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-[#f0fdfa] text-[var(--primary)] border border-[#ccfbf1]">
            <Icon size={16} />
          </div>
        )}
      </div>

      <div className="mt-2 flex items-baseline gap-2">
        <p className="tabular-nums text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          {value}
        </p>
        {trend && (
          <span
            className={cn(
              "inline-flex items-center text-xs font-semibold",
              trend.positive !== false
                ? "text-[var(--success)]"
                : "text-[var(--danger)]",
            )}
          >
            {trend.value}
          </span>
        )}
      </div>

      {note && (
        <p className="mt-1.5 text-xs text-[var(--text-secondary)] font-normal">
          {note}
        </p>
      )}
    </div>
  );
}
