import type { Severity, Status } from "@/lib/findings";

const severityStyles: Record<Severity, string> = {
  critical: "bg-red-600 text-white",
  high: "bg-orange-500 text-white",
  medium: "bg-amber-400 text-amber-950",
  low: "bg-slate-200 text-slate-700",
};

const statusStyles: Record<Status, string> = {
  open: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200",
  fixed: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200",
};

const base =
  "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide";

export function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <span data-testid="severity-badge" className={`${base} ${severityStyles[severity]}`}>
      {severity}
    </span>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span data-testid="status-badge" className={`${base} ${statusStyles[status]}`}>
      {status}
    </span>
  );
}
