import type { Stats } from "@/lib/findings";

const severityDots: Record<string, string> = {
  critical: "bg-red-600",
  high: "bg-orange-500",
  medium: "bg-amber-400",
  low: "bg-slate-400",
};

export function StatBar({ stats }: { stats: Stats }) {
  return (
    <section
      data-testid="stat-bar"
      aria-label="Audit summary"
      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-lg bg-slate-50 px-3 py-2.5">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Total findings
          </div>
          <div
            data-testid="stat-total"
            className="mt-1 text-2xl font-bold tabular-nums text-slate-900"
          >
            {stats.total}
          </div>
        </div>
        <div className="rounded-lg bg-rose-50 px-3 py-2.5">
          <div className="text-xs font-medium uppercase tracking-wide text-rose-600">
            Open
          </div>
          <div
            data-testid="stat-open"
            className="mt-1 text-2xl font-bold tabular-nums text-rose-700"
          >
            {stats.open}
          </div>
        </div>
        <div className="rounded-lg bg-emerald-50 px-3 py-2.5">
          <div className="text-xs font-medium uppercase tracking-wide text-emerald-600">
            Fixed
          </div>
          <div
            data-testid="stat-fixed"
            className="mt-1 text-2xl font-bold tabular-nums text-emerald-700"
          >
            {stats.fixed}
          </div>
        </div>
      </div>

      <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-3">
        {(Object.keys(stats.bySeverity) as Array<keyof Stats["bySeverity"]>).map(
          (severity) => (
            <div key={severity} className="flex items-center gap-1.5 text-sm">
              <span
                aria-hidden
                className={`h-2 w-2 rounded-full ${severityDots[severity]}`}
              />
              <dt className="capitalize text-slate-600">{severity}</dt>
              <dd
                data-testid={`stat-${severity}`}
                className="font-semibold tabular-nums text-slate-900"
              >
                {stats.bySeverity[severity]}
              </dd>
            </div>
          ),
        )}
      </dl>
    </section>
  );
}
