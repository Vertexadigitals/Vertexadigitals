import type { AuditLeadData } from "@/lib/brevo";
import { scoreBar, scoreSummary } from "@/lib/email-templates/audit-confirmation";
import {
  button,
  detailsTable,
  escapeHtml,
  label,
  link,
  paragraph,
  renderEmail,
} from "@/lib/email-templates/layout";

/** Internal notification for a new website-audit lead. */
export function renderAuditNotificationEmail(data: AuditLeadData): string {
  const submittedAt = new Date().toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  });
  const fullName = `${data.firstName} ${data.lastName}`;

  const body = [
    paragraph(
      `<strong style="color:#ffffff;">${escapeHtml(fullName)}</strong> ran the free website audit. They've been emailed their report — hit reply to follow up directly.`
    ),
    scoreSummary(data),
    label("Score breakdown"),
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 12px;">
      ${scoreBar("Performance", data.performanceScore)}
      ${scoreBar("SEO", data.seoScore)}
      ${scoreBar("Accessibility", data.accessibilityScore)}
      ${scoreBar("Best Practices", data.bestPracticesScore)}
    </table>`,
    label("Contact"),
    detailsTable([
      ["Name", escapeHtml(fullName)],
      ["Email", link(data.email, `mailto:${data.email}`)],
      ["Phone", escapeHtml(data.phone)],
      ["Company", escapeHtml(data.company || "Not provided")],
      ["Website", link(data.websiteUrl, data.websiteUrl)],
      ["Submitted", escapeHtml(`${submittedAt} UTC`)],
    ]),
    button(`Reply to ${data.firstName}`, `mailto:${data.email}?subject=${encodeURIComponent("Your website audit results")}`),
    `<div style="height:24px;"></div>`,
  ].join("");

  return renderEmail({
    title: "New audit lead",
    preheader: `${fullName} · ${data.websiteUrl} · Grade ${data.overallGrade}`,
    eyebrow: "New lead · Website audit",
    heading: `${fullName} audited their website`,
    body,
    footerNote: "Lead captured from vertexamarketing.com/audit.",
  });
}
