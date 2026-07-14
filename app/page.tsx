import { findings, getStats } from "@/lib/findings";
import { StatBar } from "@/components/stat-bar";
import { FindingsTable } from "@/components/findings-table";

export default function DashboardPage() {
  const stats = getStats();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Codebase health audit
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Bugs, performance issues and tech debt found in the{" "}
          <code className="rounded bg-slate-200 px-1 py-0.5 font-mono text-xs">
            acme-billing
          </code>{" "}
          platform, ranked by severity. Click a finding to see the exact
          location and the before/after fix.
        </p>
      </div>

      <StatBar stats={stats} />

      <FindingsTable findings={findings} />
    </div>
  );
}
