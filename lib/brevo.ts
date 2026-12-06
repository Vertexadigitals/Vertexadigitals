import { BrevoClient, BrevoError } from "@getbrevo/brevo";

import { siteConfig } from "@/lib/site-config";
import { renderLeadNotificationEmail } from "@/lib/email-templates/lead-notification";
import { renderAuditNotificationEmail } from "@/lib/email-templates/audit-notification";
import { renderLeadConfirmationEmail } from "@/lib/email-templates/lead-confirmation";
import {
  renderAuditConfirmationEmail,
  type AuditConfirmationEmailData,
} from "@/lib/email-templates/audit-confirmation";

// Brevo contact list that every website lead is added to: the list's ID
// from Contacts → Lists (the # column). Either variable name works.
export const VERTEXA_WEBSITE_LEADS_LIST_ID = Number(
  process.env.BREVO_LEADS_LIST_ID ?? process.env.BREVO_LIST_ID ?? 3
);

// Inbox that receives every form-submission notification (contact page,
// quote form, website audit). Server-only: this module never ships to the
// browser, so the address is not exposed on the site.
const LEADS_INBOX = "ajay@vertexamarketing.com";

// "From" address for every email the site sends. Must be a verified
// sender (or on a verified domain) in Brevo.
const SENDER_EMAIL = siteConfig.contact.email;

// Replies to the automatic emails visitors receive go here, so a visitor
// who answers their confirmation lands straight in our inbox.
const REPLY_TO = { email: LEADS_INBOX, name: "Vertexa Marketing" };

export interface LeadData {
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  phone?: string;
  service: string;
  budget?: string;
  projectDetails: string;
  referenceNumber: string;
  submissionSource: "Contact Page" | "Quote CTA Popup";
}

const brevo = new BrevoClient({
  apiKey: process.env.BREVO_API_KEY ?? "",
});

/**
 * Emails the lead to LEADS_INBOX. Resolves to whether Brevo accepted it,
 * so the API route can tell the visitor when their request did not go
 * through instead of showing a false success.
 */
export async function sendLeadNotificationEmail(data: LeadData): Promise<boolean> {
  try {
    await brevo.transactionalEmails.sendTransacEmail({
      sender: {
        email: SENDER_EMAIL,
        name: "Vertexa Marketing Website",
      },
      to: [{ email: LEADS_INBOX }],
      // "Reply" in the inbox goes straight to the person who submitted.
      replyTo: { email: data.email, name: `${data.firstName} ${data.lastName}` },
      subject: `New Lead: ${data.firstName} ${data.lastName} - ${data.service}`,
      htmlContent: renderLeadNotificationEmail(data),
    });
    return true;
  } catch (error) {
    console.error("[Brevo Email Error]", error);
    return false;
  }
}

/**
 * Automatic "we've received your request" email to the person who
 * submitted the contact or quote form. Replies go to LEADS_INBOX.
 */
export async function sendLeadConfirmationEmail(data: LeadData): Promise<void> {
  try {
    await brevo.transactionalEmails.sendTransacEmail({
      sender: { email: SENDER_EMAIL, name: "Vertexa Marketing" },
      to: [{ email: data.email, name: `${data.firstName} ${data.lastName}` }],
      replyTo: REPLY_TO,
      subject: `We've received your request — ${data.referenceNumber}`,
      htmlContent: renderLeadConfirmationEmail(data),
    });
  } catch (error) {
    console.error("[Brevo Lead Confirmation Email Error]", error);
  }
}

export async function addContactToBrevoList(data: LeadData): Promise<void> {
  const attributes = {
    FIRSTNAME: data.firstName,
    LASTNAME: data.lastName,
    COMPANY: data.company ?? "",
    PHONE_NUMBER: data.phone ?? "",
    SERVICE: data.service,
    BUDGET: data.budget ?? "",
    PROJECT_DETAILS: data.projectDetails,
    REFERENCE_NUMBER: data.referenceNumber,
    SUBMISSION_SOURCE: data.submissionSource,
  };

  // Step 1: create or update the contact WITHOUT listIds. Brevo treats a
  // createContact call that includes listIds as a silent import, which
  // does not emit the "contact added to list" event that automations
  // listen for. Keeping list membership out of this call is deliberate.
  try {
    await brevo.contacts.createContact({
      email: data.email,
      updateEnabled: true,
      attributes,
    });
  } catch (error) {
    console.error("[Brevo Contact Create Error]", error);
    try {
      await brevo.contacts.updateContact({
        identifier: data.email,
        attributes,
      });
    } catch (updateError) {
      console.error("[Brevo Contact Update Error]", updateError);
    }
  }

  // Step 2: add the contact to the list through the dedicated endpoint.
  // This call — not the listIds shortcut above — is what actually emits
  // the "added to list" event that triggers Brevo automations.
  try {
    await brevo.contacts.addContactToList({
      listId: VERTEXA_WEBSITE_LEADS_LIST_ID,
      body: { emails: [data.email] },
    });
  } catch (error) {
    // Brevo returns 400 "invalid_parameter" when the contact is already
    // on the list (e.g. a repeat submission from the same email) — that's
    // an expected outcome, not a failure, so it's not logged as an error.
    const alreadyInList =
      error instanceof BrevoError &&
      error.statusCode === 400 &&
      typeof (error.body as { message?: string } | undefined)?.message === "string" &&
      (error.body as { message: string }).message.toLowerCase().includes("already");

    if (!alreadyInList) {
      console.error("[Brevo Add To List Error]", error);
    }
  }
}

// ─── Audit Tool Lead Capture ──────────────────────────────────────────────────

export interface AuditLeadData {
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  phone: string;
  websiteUrl: string;
  overallGrade: string;
  overallScore: number;
  performanceScore: number;
  seoScore: number;
  accessibilityScore: number;
  bestPracticesScore: number;
}

export async function submitAuditLead(data: AuditLeadData): Promise<void> {
  const attributes = {
    FIRSTNAME: data.firstName,
    LASTNAME: data.lastName,
    COMPANY: data.company ?? "",
    PHONE_NUMBER: data.phone,
    // Audit-specific attributes (create these custom fields in Brevo if not present)
    AUDIT_URL: data.websiteUrl,
    AUDIT_GRADE: data.overallGrade,
    AUDIT_SCORE: data.overallScore,
    AUDIT_PERFORMANCE: data.performanceScore,
    AUDIT_SEO: data.seoScore,
    AUDIT_ACCESSIBILITY: data.accessibilityScore,
    AUDIT_BEST_PRACTICES: data.bestPracticesScore,
    AUDIT_DATE: new Date().toISOString().split("T")[0], // YYYY-MM-DD
    LEAD_TYPE: "audit_lead",
    SUBMISSION_SOURCE: "Website Audit Tool",
  };

  try {
    await brevo.contacts.createContact({
      email: data.email,
      updateEnabled: true,
      attributes,
    });
  } catch (error) {
    console.error("[Brevo Audit Contact Create Error]", error);
    try {
      await brevo.contacts.updateContact({
        identifier: data.email,
        attributes,
      });
    } catch (updateError) {
      console.error("[Brevo Audit Contact Update Error]", updateError);
    }
  }

  try {
    await brevo.contacts.addContactToList({
      listId: VERTEXA_WEBSITE_LEADS_LIST_ID,
      body: { emails: [data.email] },
    });
  } catch (error) {
    const alreadyInList =
      error instanceof BrevoError &&
      error.statusCode === 400 &&
      typeof (error.body as { message?: string } | undefined)?.message === "string" &&
      (error.body as { message: string }).message.toLowerCase().includes("already");
    if (!alreadyInList) {
      console.error("[Brevo Audit Add To List Error]", error);
    }
  }
}

export async function sendAuditNotificationEmail(data: AuditLeadData): Promise<void> {
  try {
    await brevo.transactionalEmails.sendTransacEmail({
      sender: {
        email: SENDER_EMAIL,
        name: "Vertexa Marketing Website",
      },
      to: [{ email: LEADS_INBOX }],
      replyTo: { email: data.email, name: `${data.firstName} ${data.lastName}` },
      subject: `New Audit Lead: ${data.firstName} ${data.lastName} — ${data.websiteUrl} (Grade ${data.overallGrade})`,
      htmlContent: renderAuditNotificationEmail(data),
    });
  } catch (error) {
    console.error("[Brevo Audit Email Error]", error);
  }
}

export type { AuditConfirmationEmailData };

/** Emails the audit report to the person who ran it. Replies go to LEADS_INBOX. */
export async function sendAuditConfirmationEmail(data: AuditConfirmationEmailData): Promise<void> {
  try {
    await brevo.transactionalEmails.sendTransacEmail({
      sender: { email: SENDER_EMAIL, name: "Vertexa Marketing" },
      to: [{ email: data.email, name: data.firstName }],
      replyTo: REPLY_TO,
      subject: `Your Website Audit Report — Grade ${data.overallGrade} (${data.overallScore}/100)`,
      htmlContent: renderAuditConfirmationEmail(data),
    });
  } catch (error) {
    console.error("[Brevo Audit Confirmation Email Error]", error);
  }
}
