"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  SEVERITIES,
  severityRank,
  type Finding,
  type Severity,
  type Status,
} from "@/lib/findings";
import { SeverityBadge, StatusBadge } from "@/components/ui/badge";

type SeverityFilter = Severity | "all";
type StatusFilter = Status | "all";
type SortOrder = "critical-first" | "low-first" | "open-first";

const selectClass =
  "h-9 rounded-md border border-slate-300 bg-white px-2.5 text-sm text-slate-700 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-1 focus:ring-slate-500";

export function FindingsTable({ findings }: { findings: Finding[] }) {
  const router = useRouter();
  const [severity, setSeverity] = useState<SeverityFilter>("all");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [sort, setSort] = useState<SortOrder>("critical-first");

  const visible = useMemo(() => {
    const filtered = findings.filter(
      (f) =>
        (severity === "all" || f.severity === severity) &&
        (status === "all" || f.status === status),
    );
    return filtered.sort((a, b) => {
      if (sort === "low-first")
        return severityRank[b.severity] - severityRank[a.severity];
      if (sort === "open-first" && a.status !== b.status)
        return a.status === "open" ? -1 : 1;
      return severityRank[a.severity] - severityRank[b.severity];
    });
  }, [findings, severity, status, sort]);

  return (
    <section aria-label="Audit findings">
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex flex-col gap-1 text-xs font-medium text-slate-500">
          Severity
          <select
            data-testid="severity-filter"
            className={selectClass}
            value={severity}
            onChange={(e) => setSeverity(e.target.value as SeverityFilter)}
          >
            <option value="all">All severities</option>
            {SEVERITIES.map((s) => (
              <option key={s} value={s}>
                {s[0].toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs font-medium text-slate-500">
          Status
          <select
            data-testid="status-filter"
            className={selectClass}
            value={status}
            onChange={(e) => setStatus(e.target.value as StatusFilter)}
          >
            <option value="all">All statuses</option>
            <option value="open">Open</option>
            <option value="fixed">Fixed</option>
          </select>
        </label>

        <label className="flex flex-col gap-1 text-xs font-medium text-slate-500">
          Sort
          <select
            data-testid="sort-order"
            className={selectClass}
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOrder)}
          >
            <option value="critical-first">Critical first</option>
            <option value="low-first">Low first</option>
            <option value="open-first">Open first</option>
          </select>
        </label>

        <p className="ml-auto pb-2 text-sm tabular-nums text-slate-500">
          {visible.length} of {findings.length} findings
        </p>
      </div>

      {visible.length === 0 ? (
        <div
          data-testid="empty-state"
          className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center"
        >
          <p className="font-medium text-slate-700">
            No findings match the current filters.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try a different severity or status combination.
          </p>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-medium">Severity</th>
                <th className="px-4 py-3 font-medium">Finding</th>
                <th className="hidden px-4 py-3 font-medium md:table-cell">
                  Location
                </th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((f) => (
                <tr
                  key={f.id}
                  data-testid="finding-row"
                  tabIndex={0}
                  onClick={() => router.push(`/findings/${f.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") router.push(`/findings/${f.id}`);
                  }}
                  className="cursor-pointer border-b border-slate-100 transition-colors last:border-0 hover:bg-slate-50 focus:bg-slate-50 focus:outline-none"
                >
                  <td className="px-4 py-3 align-top">
                    <SeverityBadge severity={f.severity} />
                  </td>
                  <td className="max-w-[420px] px-4 py-3 align-top">
                    <div className="font-medium text-slate-900">{f.title}</div>
                    <div className="mt-0.5 line-clamp-1 text-slate-500">
                      {f.description}
                    </div>
                    <div className="mt-1 font-mono text-xs text-slate-400 md:hidden">
                      {f.file}:{f.line}
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 align-top font-mono text-xs text-slate-500 md:table-cell">
                    {f.file}:{f.line}
                  </td>
                  <td className="px-4 py-3 align-top">
                    <StatusBadge status={f.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
