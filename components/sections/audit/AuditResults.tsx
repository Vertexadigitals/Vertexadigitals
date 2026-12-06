import Link from "next/link";
import { ArrowRight, CheckCircle, AlertTriangle, XCircle, Info } from "lucide-react";

import type { AuditResult } from "@/components/sections/audit/AuditTool";

// ─── Types ────────────────────────────────────────────────────────────────────

type CwvStatus = "good" | "needs-improvement" | "poor" | "unknown";
type ImpactLevel = "critical" | "high" | "medium" | "low";

// ─── CWV meta ─────────────────────────────────────────────────────────────────

const CWV_META: Record<string, { abbr: string; full: string; description: string }> = {
  lcp: {
    abbr: "LCP",
    full: "Largest Contentful Paint",
    description: "How fast the largest visible element loads",
  },
  fid: {
    abbr: "INP",
    full: "Interaction to Next Paint",
    description: "How quickly the page responds to input",
  },
  cls: {
    abbr: "CLS",
    full: "Cumulative Layout Shift",
    description: "How much content unexpectedly shifts during load",
  },
  fcp: {
    abbr: "FCP",
    full: "First Contentful Paint",
    description: "Time until first content appears on screen",
  },
  ttfb: {
    abbr: "TTFB",
    full: "Time to First Byte",
    description: "How fast the server starts sending a response",
  },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function cwvStyles(status: CwvStatus) {
  switch (status) {
    case "good":
      return {
        value: "text-green-400",
        badge: "bg-green-500/10 text-green-300 border-green-500/30",
        border: "border-green-500/30 bg-green-500/5",
        label: "Good",
      };
    case "needs-improvement":
      return {
        value: "text-yellow-400",
        badge: "bg-yellow-500/10 text-yellow-300 border-yellow-500/30",
        border: "border-yellow-500/30 bg-yellow-500/5",
        label: "Improve",
      };
    case "poor":
      return {
        value: "text-red-400",
        badge: "bg-red-500/10 text-red-300 border-red-500/30",
        border: "border-red-500/30 bg-red-500/5",
        label: "Poor",
      };
    default:
      return {
        value: "text-neutral-500",
        badge: "bg-white/8 text-neutral-400 border-white/15",
        border: "border-white/15 bg-white/3",
        label: "N/A",
      };
  }
}

function impactStyles(impact: ImpactLevel) {
  switch (impact) {
    case "critical":
      return { badge: "bg-red-500/10 text-red-300 border-red-500/30", label: "Critical" };
    case "high":
      return { badge: "bg-orange-500/10 text-orange-300 border-orange-500/30", label: "High" };
    case "medium":
      return { badge: "bg-yellow-500/10 text-yellow-300 border-yellow-500/30", label: "Medium" };
    case "low":
      return { badge: "bg-blue-500/10 text-blue-300 border-blue-500/30", label: "Low" };
  }
}

function impactOrder(impact: ImpactLevel) {
  return { critical: 0, high: 1, medium: 2, low: 3 }[impact];
}

function ImpactIcon({ impact }: { impact: ImpactLevel }) {
  const cls = "size-4 shrink-0 mt-0.5";
  switch (impact) {
    case "critical": return <XCircle className={`${cls} text-red-500`} aria-hidden="true" />;
    case "high":     return <AlertTriangle className={`${cls} text-orange-500`} aria-hidden="true" />;
    case "medium":   return <Info className={`${cls} text-yellow-500`} aria-hidden="true" />;
    case "low":      return <CheckCircle className={`${cls} text-blue-400`} aria-hidden="true" />;
  }
}

// ─── CWV Card ─────────────────────────────────────────────────────────────────

function CwvCard({
  metaKey,
  vital,
}: {
  metaKey: string;
  vital: AuditResult["coreWebVitals"]["lcp"];
}) {
  const meta = CWV_META[metaKey] ?? { abbr: metaKey.toUpperCase(), full: metaKey, description: "" };
  const s = cwvStyles(vital.status as CwvStatus);

  return (
    <div
      className={`flex flex-col rounded-xl border p-4 ${s.border}`}
      aria-label={`${meta.full}: ${vital.displayValue} — ${s.label}`}
    >
      {/* Header row */}
      <div className="flex items-center justify-between gap-1">
        <span className="text-xs font-bold tracking-widest text-neutral-400 uppercase">
          {meta.abbr}
        </span>
        <span className={`rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${s.badge}`}>
          {s.label}
        </span>
      </div>

      {/* Value */}
      <p className={`mt-3 text-[1.6rem] font-bold leading-none tabular-nums ${s.value}`}>
        {vital.displayValue}
      </p>

      {/* Labels */}
      <p className="mt-2 text-[11px] font-semibold text-neutral-200 leading-tight">
        {meta.full}
      </p>
      <p className="mt-0.5 text-[10px] leading-snug text-neutral-500">
        {meta.description}
      </p>
    </div>
  );
}

// ─── Issue Row ────────────────────────────────────────────────────────────────

function IssueRow({ issue }: { issue: AuditResult["issues"][number] }) {
  const s = impactStyles(issue.impact as ImpactLevel);

  return (
    <li className="flex gap-3 py-4 border-b border-white/10 last:border-0 last:pb-0 first:pt-0">
      <ImpactIcon impact={issue.impact as ImpactLevel} />

      <div className="flex-1 min-w-0">
        {/* Title row */}
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${s.badge}`}>
              {s.label}
            </span>
            <span className="text-sm font-semibold text-white">
              {issue.title}
            </span>
          </div>
          {issue.displayValue && (
            <span className="shrink-0 rounded bg-white/8 px-2 py-0.5 text-[11px] font-light tabular-nums text-neutral-400">
              {issue.displayValue}
            </span>
          )}
        </div>

        {/* Fix */}
        {issue.howToFix && (
          <p className="mt-2 text-xs leading-relaxed text-neutral-300">
            <span className="font-semibold text-white">Fix: </span>
            {issue.howToFix}
          </p>
        )}
      </div>
    </li>
  );
}

// ─── Issue group ──────────────────────────────────────────────────────────────

function IssueGroup({
  label,
  issues,
}: {
  label: string;
  issues: AuditResult["issues"];
}) {
  if (issues.length === 0) return null;
  return (
    <div>
      <h3 className="mb-1 text-[11px] font-bold tracking-widest text-neutral-500 uppercase">
        {label}
      </h3>
      <ul>
        {issues.map((issue) => (
          <IssueRow key={issue.id} issue={issue} />
        ))}
      </ul>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

interface AuditResultsProps {
  result: AuditResult;
}

export function AuditResults({ result }: AuditResultsProps) {
  const cwvKeys = ["lcp", "fid", "cls", "fcp", "ttfb"] as const;

  const allIssues = [...result.issues].sort(
    (a, b) => impactOrder(a.impact as ImpactLevel) - impactOrder(b.impact as ImpactLevel)
  );

  const critical = allIssues.filter((i) => i.impact === "critical");
  const high     = allIssues.filter((i) => i.impact === "high");
  const medium   = allIssues.filter((i) => i.impact === "medium");
  const low      = allIssues.filter((i) => i.impact === "low");

  const urgentCount = critical.length + high.length;

  // How many CWVs are poor/needs-improvement
  const cwvPoorCount = cwvKeys.filter(
    (k) => result.coreWebVitals[k].status === "poor" || result.coreWebVitals[k].status === "needs-improvement"
  ).length;

  return (
    <div className="space-y-5">

      {/* ── Core Web Vitals ──────────────────────────────────────────── */}
      <div className="rounded-[2rem] border border-white/12 bg-white/3 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="font-sans text-xl font-light text-white">
              Core Web Vitals
            </h2>
            <p className="mt-0.5 text-sm text-neutral-400">
              Google ranking signals — measured on mobile.
            </p>
          </div>
          {cwvPoorCount > 0 && (
            <span className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-300">
              {cwvPoorCount} metric{cwvPoorCount !== 1 ? "s" : ""} need attention
            </span>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {cwvKeys.map((key) => (
            <CwvCard key={key} metaKey={key} vital={result.coreWebVitals[key]} />
          ))}
        </div>

        {/* CWV legend */}
        <div className="mt-4 flex flex-wrap gap-4 border-t border-white/10 pt-4">
          {[
            { color: "bg-green-500", label: "Good" },
            { color: "bg-yellow-500", label: "Needs Improvement" },
            { color: "bg-red-500", label: "Poor" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-1.5">
              <span className={`size-2 rounded-full ${item.color}`} />
              <span className="text-[11px] text-neutral-400">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Issues ───────────────────────────────────────────────────── */}
      {allIssues.length > 0 && (
        <div className="rounded-[2rem] border border-white/12 bg-white/3 p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-sans text-xl font-light text-white">
                Issues &amp; Recommendations
              </h2>
              <p className="mt-0.5 text-sm text-neutral-400">
                {allIssues.length} issue{allIssues.length !== 1 ? "s" : ""} found
                {urgentCount > 0 && ` — ${urgentCount} require immediate attention`}
              </p>
            </div>

            {/* Impact summary pills */}
            <div className="flex flex-wrap gap-2">
              {critical.length > 0 && (
                <span className="rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-300">
                  {critical.length} Critical
                </span>
              )}
              {high.length > 0 && (
                <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-300">
                  {high.length} High
                </span>
              )}
              {medium.length > 0 && (
                <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs font-semibold text-yellow-300">
                  {medium.length} Medium
                </span>
              )}
              {low.length > 0 && (
                <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                  {low.length} Low
                </span>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-6">
            <IssueGroup label="Critical" issues={critical} />
            <IssueGroup label="High Priority" issues={high} />
            <IssueGroup label="Medium Priority" issues={medium} />
            <IssueGroup label="Low Priority" issues={low} />
          </div>
        </div>
      )}

      {/* ── CTA banner ───────────────────────────────────────────────── */}
      <div className="overflow-hidden rounded-[2rem] border border-white/12 bg-linear-to-br from-white/6 to-white/2">
        <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-lg">
            <p className="text-xs font-semibold tracking-widest text-neutral-500 uppercase">
              Next Step
            </p>
            <h2 className="mt-2 font-sans text-2xl font-light text-white">
              Let&apos;s fix your website together.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-neutral-500">
              Your site scored{" "}
              <span className="font-semibold text-white">
                {result.overallScore}/100
              </span>
              .{" "}
              {result.overallScore < 70
                ? "Our team can implement every fix above and get you to 90+ with measurable results."
                : "A few targeted improvements can push you to a perfect score and improve rankings."}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:items-end">
            <Link
              href="/contact"
              className="rounded-full bg-white text-black hover:bg-neutral-200 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition-colors"
            >
              Get a Free Improvement Plan
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-light text-neutral-300 transition-colors hover:border-white/50 hover:text-white"
            >
              View Our Services
            </Link>
          </div>
        </div>

        {/* Stat strip */}
        <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10">
          {[
            { value: "15+", label: "Years of experience" },
            { value: "200+", label: "Sites optimised" },
            { value: "48h", label: "Avg. response time" },
          ].map((stat) => (
            <div key={stat.label} className="px-4 py-4 text-center sm:px-6">
              <p className="font-sans text-xl font-light text-white">{stat.value}</p>
              <p className="mt-0.5 text-[11px] text-neutral-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
