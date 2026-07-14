import Link from "next/link";
import { notFound } from "next/navigation";
import { findings, getFinding } from "@/lib/findings";
import { SeverityBadge, StatusBadge } from "@/components/ui/badge";

export function generateStaticParams() {
  return findings.map((f) => ({ id: f.id }));
}

export default async function FindingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const finding = getFinding(id);
  if (!finding) notFound();

  return (
    <article className="space-y-6">
      <div>
        <Link
          href="/"
          className="text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          ← Back to dashboard
        </Link>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <SeverityBadge severity={finding.severity} />
          <StatusBadge status={finding.status} />
        </div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight">
          {finding.title}
        </h1>
        <p className="mt-2 font-mono text-sm text-slate-500">
          <span
            data-testid="file-line"
            className="rounded bg-slate-200 px-1.5 py-0.5"
          >
            {finding.file}:{finding.line}
          </span>
        </p>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          What&apos;s wrong
        </h2>
        <p className="mt-2 leading-relaxed text-slate-700">
          {finding.description}
        </p>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-rose-200 bg-white shadow-sm">
          <div className="border-b border-rose-100 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700">
            Before — {finding.status === "fixed" ? "as found" : "current code"}
          </div>
          <pre
            data-testid="before-code"
            className="overflow-x-auto bg-rose-50/40 p-4 font-mono text-xs leading-relaxed text-slate-800"
          >
            <code>{finding.beforeCode}</code>
          </pre>
        </div>
        <div className="overflow-hidden rounded-xl border border-emerald-200 bg-white shadow-sm">
          <div className="border-b border-emerald-100 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
            After — {finding.status === "fixed" ? "shipped fix" : "proposed fix"}
          </div>
          <pre
            data-testid="after-code"
            className="overflow-x-auto bg-emerald-50/40 p-4 font-mono text-xs leading-relaxed text-slate-800"
          >
            <code>{finding.afterCode}</code>
          </pre>
        </div>
      </section>
    </article>
  );
}
