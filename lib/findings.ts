import findingsData from "@/data/findings.json";

export type Severity = "critical" | "high" | "medium" | "low";
export type Status = "open" | "fixed";

export type Finding = {
  id: string;
  title: string;
  severity: Severity;
  status: Status;
  file: string;
  line: number;
  description: string;
  beforeCode: string;
  afterCode: string;
};

export const SEVERITIES: Severity[] = ["critical", "high", "medium", "low"];

export const severityRank: Record<Severity, number> = {
  critical: 0,
  high: 1,
  medium: 2,
  low: 3,
};

export const findings = findingsData as Finding[];

export function getFinding(id: string): Finding | undefined {
  return findings.find((f) => f.id === id);
}

export type Stats = {
  total: number;
  open: number;
  fixed: number;
  bySeverity: Record<Severity, number>;
};

export function getStats(): Stats {
  const bySeverity: Record<Severity, number> = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
  };
  let open = 0;
  for (const f of findings) {
    bySeverity[f.severity] += 1;
    if (f.status === "open") open += 1;
  }
  return {
    total: findings.length,
    open,
    fixed: findings.length - open,
    bySeverity,
  };
}
