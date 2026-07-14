import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How this audit approach works — PulseAudit",
};

export default function AboutPage() {
  return (
    <article className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">
        How this audit approach works
      </h1>

      <p
        data-testid="methodology"
        className="text-lg leading-relaxed text-slate-700"
      >
        Every engagement starts with a fixed-scope, read-only audit: I trace
        the highest-traffic user flows through the codebase and log every bug,
        performance bottleneck and tech-debt landmine as a severity-ranked
        finding with an exact file:line reference. Each finding ships with a
        concrete before/after patch, so the fix is scoped and reviewable
        before any code changes land. Fixes are then delivered in severity
        order behind tests, so the platform gets measurably healthier with
        every merge.
      </p>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Why this matters for a &ldquo;fix + build&rdquo; engagement
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
          <li>
            <strong>Triage before touching code.</strong> The severity ranking
            keeps a double-charge bug ahead of a deprecated lifecycle method —
            budget goes where the business risk is.
          </li>
          <li>
            <strong>Every claim is verifiable.</strong> A finding without a
            file:line reference and a reproducible symptom doesn&apos;t make
            the list.
          </li>
          <li>
            <strong>Fixes stay reviewable.</strong> Small before/after diffs
            instead of big-bang refactors mean your team can approve each
            change in minutes.
          </li>
        </ul>
      </section>

      <p className="text-sm text-slate-500">
        This demo seeds the dashboard with ten representative findings from a
        mock SaaS billing platform.{" "}
        <Link href="/" className="font-medium text-slate-900 underline">
          Explore the dashboard →
        </Link>
      </p>
    </article>
  );
}
