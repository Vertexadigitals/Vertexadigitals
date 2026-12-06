import type { LeadData } from "@/lib/brevo";
import {
  button,
  detailsTable,
  escapeHtml,
  label,
  link,
  paragraph,
  quoteBlock,
  renderEmail,
} from "@/lib/email-templates/layout";

/** Internal notification for a new contact/quote lead. */
export function renderLeadNotificationEmail(data: LeadData): string {
  const submittedAt = new Date().toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  });
  const fullName = `${data.firstName} ${data.lastName}`;

  const body = [
    paragraph(
      `<strong style="color:#ffffff;">${escapeHtml(fullName)}</strong> submitted the ${escapeHtml(data.submissionSource)} form. Hit reply to answer them directly.`
    ),
    detailsTable([
      ["Name", escapeHtml(fullName)],
      ["Email", link(data.email, `mailto:${data.email}`)],
      ["Phone", escapeHtml(data.phone || "Not provided")],
      ["Company", escapeHtml(data.company || "Not provided")],
      ["Service", escapeHtml(data.service)],
      ["Budget", escapeHtml(data.budget || "Not specified")],
      ["Reference", escapeHtml(data.referenceNumber)],
      ["Submitted", escapeHtml(`${submittedAt} UTC`)],
    ]),
    label("Project details"),
    quoteBlock(data.projectDetails),
    button(`Reply to ${data.firstName}`, `mailto:${data.email}?subject=${encodeURIComponent(`Re: your enquiry (${data.referenceNumber})`)}`),
    `<div style="height:24px;"></div>`,
  ].join("");

  return renderEmail({
    title: "New lead",
    preheader: `${fullName} · ${data.service} · ${data.referenceNumber}`,
    eyebrow: `New lead · ${data.submissionSource}`,
    heading: `${fullName} wants ${data.service}`,
    body,
    footerNote: "Lead captured from vertexamarketing.com.",
  });
}
