import { siteConfig } from "@/lib/site-config";
import {
  button,
  escapeHtml,
  label,
  paragraph,
  renderEmail,
} from "@/lib/email-templates/layout";

export interface AuditConfirmationEmailData {
  firstName: string;
  email: string;
  websiteUrl: string;
  overallGrade: string;
  overallScore: number;
  performanceScore: number;
  seoScore: number;
  accessibilityScore: number;
  bestPracticesScore: number;
}

/** Traffic-light colour for a 0–100 score, tuned for a black background. */
export function scoreColor(score: number): string {
  if (score >= 90) return "#22c55e";
  if (score >= 70) return "#eab308";
  if (score >= 50) return "#f97316";
  return "#ef4444";
}

export function gradeColor(grade: string): string {
  const map: Record<string, string> = {
    A: "#22c55e", B: "#84cc16", C: "#eab308", D: "#f97316", F: "#ef4444",
  };
  return map[grade] ?? "#8a8a8a";
}

/** Grade + overall score panel, shared with the internal audit email. */
export function scoreSummary(data: {
  overallGrade: string;
  overallScore: number;
  websiteUrl: string;
}) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#141414" style="background-color:#141414;border:1px solid #262626;border-radius:14px;border-collapse:separate;margin:0 0 24px;">
    <tr>
      <td style="padding:22px;text-align:center;width:110px;border-right:1px solid #262626;">
        <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:#8a8a8a;">Grade</p>
        <p style="margin:6px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:52px;font-weight:300;line-height:1;color:${gradeColor(data.overallGrade)};">${escapeHtml(data.overallGrade)}</p>
      </td>
      <td style="padding:22px 24px;">
        <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:#8a8a8a;">Overall score</p>
        <p style="margin:6px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:36px;font-weight:300;line-height:1;color:${scoreColor(data.overallScore)};">${data.overallScore}<span style="font-size:16px;color:#8a8a8a;">/100</span></p>
        <p style="margin:10px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#d4d4d4;word-break:break-all;">${escapeHtml(data.websiteUrl)}</p>
      </td>
    </tr>
  </table>`;
}

/** One category score with a bar. */
export function scoreBar(name: string, score: number) {
  const pct = Math.max(2, Math.min(100, score));
  return `<tr><td style="padding:0 0 16px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
      <td style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#d4d4d4;">${escapeHtml(name)}</td>
      <td style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;color:${scoreColor(score)};text-align:right;">${score}/100</td>
    </tr></table>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:8px;"><tr>
      <td width="${pct}%" height="6" bgcolor="${scoreColor(score)}" style="height:6px;line-height:6px;font-size:0;background-color:${scoreColor(score)};border-radius:3px;">&nbsp;</td>
      <td height="6" bgcolor="#262626" style="height:6px;line-height:6px;font-size:0;background-color:#262626;border-radius:3px;">&nbsp;</td>
    </tr></table>
  </td></tr>`;
}

/** Report emailed to someone who runs the free website audit. */
export function renderAuditConfirmationEmail(data: AuditConfirmationEmailData): string {
  const body = [
    paragraph(`Hi ${escapeHtml(data.firstName)},`),
    paragraph(
      "Your free website audit is complete. These scores come straight from Google PageSpeed Insights and reflect how your site performs for real visitors on mobile."
    ),
    scoreSummary(data),
    label("Score breakdown"),
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 12px;">
      ${scoreBar("Performance", data.performanceScore)}
      ${scoreBar("SEO", data.seoScore)}
      ${scoreBar("Accessibility", data.accessibilityScore)}
      ${scoreBar("Best Practices", data.bestPracticesScore)}
    </table>`,
    paragraph(
      "Want to know what's holding your scores back — and how to fix it? We can walk you through the findings and put together a clear improvement plan."
    ),
    paragraph(
      "<strong style=\"color:#ffffff;\">Just reply to this email</strong> with any questions, or request your plan below."
    ),
    button("Get a free improvement plan", `${siteConfig.url}${siteConfig.cta.href}`),
    `<p style="margin:28px 0 24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#d4d4d4;">Talk soon,<br /><strong style="color:#ffffff;">The Vertexa Marketing team</strong></p>`,
  ].join("");

  return renderEmail({
    title: "Your website audit report",
    preheader: `Grade ${data.overallGrade} · ${data.overallScore}/100 for ${data.websiteUrl}`,
    eyebrow: "Free website audit",
    heading: "Your website audit report is ready.",
    body,
    footerNote: "You're receiving this because you requested a free audit at vertexamarketing.com/audit.",
  });
}
