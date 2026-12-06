import type { LeadData } from "@/lib/brevo";
import { siteConfig } from "@/lib/site-config";
import {
  button,
  detailsTable,
  escapeHtml,
  label,
  paragraph,
  quoteBlock,
  renderEmail,
} from "@/lib/email-templates/layout";

/** Auto-reply sent to someone who submits the contact or quote form. */
export function renderLeadConfirmationEmail(data: LeadData): string {
  const name = escapeHtml(data.firstName);

  const steps = [
    ["01", "We review your request", "A founder reads every enquiry personally — no account managers."],
    ["02", "We reply within 24–48 hours", "With questions, a proposed approach, or a time to talk."],
    ["03", "You get a clear proposal", "Scope, timeline and investment — no hidden fees, no obligation."],
  ]
    .map(
      ([n, title, text]) => `<tr>
        <td style="padding:0 16px 16px 0;vertical-align:top;width:34px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#10b981;">${n}</td>
        <td style="padding:0 0 16px;vertical-align:top;font-family:Arial,Helvetica,sans-serif;">
          <p style="margin:0;font-size:14px;font-weight:700;color:#ffffff;">${title}</p>
          <p style="margin:4px 0 0;font-size:13px;line-height:1.55;color:#8a8a8a;">${text}</p>
        </td>
      </tr>`
    )
    .join("");

  const body = [
    paragraph(`Hi ${name},`),
    paragraph(
      "Thank you for reaching out to Vertexa Marketing. We've received your request and it's already with our team."
    ),
    detailsTable([
      ["Reference", `<strong>${escapeHtml(data.referenceNumber)}</strong>`],
      ["Service", escapeHtml(data.service)],
      ...(data.budget ? ([["Budget", escapeHtml(data.budget)]] as [string, string][]) : []),
    ]),
    label("Your message"),
    quoteBlock(data.projectDetails),
    label("What happens next"),
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 20px;">${steps}</table>`,
    paragraph(
      "Have something to add — links, files or more context? <strong style=\"color:#ffffff;\">Just reply to this email</strong> and it comes straight to us."
    ),
    button("See our services", `${siteConfig.url}/services`),
    `<p style="margin:28px 0 24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#d4d4d4;">Talk soon,<br /><strong style="color:#ffffff;">The Vertexa Marketing team</strong></p>`,
  ].join("");

  return renderEmail({
    title: "We've received your request",
    preheader: `Thanks ${data.firstName} — we'll reply within 24–48 hours. Reference ${data.referenceNumber}.`,
    eyebrow: "Request received",
    heading: "Thanks — we've got your request.",
    body,
    footerNote: "You're receiving this because you contacted us through vertexamarketing.com.",
  });
}
