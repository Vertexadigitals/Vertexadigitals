import { siteConfig } from "@/lib/site-config";

// Shared black-theme layout for every email the site sends — the
// auto-replies visitors receive and the lead notifications we receive.
// Email clients ignore <style> blocks and modern CSS, so everything is
// table-based with inline styles; `bgcolor` attributes keep the dark
// background in Outlook.

const FONT = "Arial, Helvetica, sans-serif";

export const color = {
  page: "#f1f1f1",
  card: "#0b0b0b",
  panel: "#141414",
  border: "#262626",
  text: "#ffffff",
  body: "#d4d4d4",
  muted: "#8a8a8a",
  accent: "#10b981",
};

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** A paragraph of body copy. `html` is trusted markup — escape user input first. */
export function paragraph(html: string, opts: { muted?: boolean; size?: number } = {}) {
  return `<p style="margin:0 0 16px;font-family:${FONT};font-size:${opts.size ?? 15}px;line-height:1.65;color:${opts.muted ? color.muted : color.body};">${html}</p>`;
}

/** Small uppercase label above a block. */
export function label(text: string) {
  return `<p style="margin:0 0 10px;font-family:${FONT};font-size:11px;letter-spacing:0.18em;text-transform:uppercase;color:${color.muted};">${escapeHtml(text)}</p>`;
}

/** White pill button. */
export function button(text: string, href: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 4px;"><tr>
    <td bgcolor="#ffffff" style="border-radius:999px;background-color:#ffffff;">
      <a href="${escapeHtml(href)}" style="display:inline-block;padding:14px 30px;font-family:${FONT};font-size:14px;font-weight:700;color:#000000;text-decoration:none;border-radius:999px;">${escapeHtml(text)} &rarr;</a>
    </td>
  </tr></table>`;
}

/** Label/value rows in a bordered panel. Values are trusted markup. */
export function detailsTable(rows: [string, string][]) {
  const body = rows
    .map(
      ([k, v], i) => `<tr>
        <td style="padding:13px 18px;${i ? `border-top:1px solid ${color.border};` : ""}font-family:${FONT};font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${color.muted};vertical-align:top;width:38%;">${escapeHtml(k)}</td>
        <td style="padding:13px 18px;${i ? `border-top:1px solid ${color.border};` : ""}font-family:${FONT};font-size:14px;color:${color.text};vertical-align:top;">${v}</td>
      </tr>`
    )
    .join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${color.panel}" style="background-color:${color.panel};border:1px solid ${color.border};border-radius:14px;border-collapse:separate;margin:0 0 24px;">${body}</table>`;
}

/** A quoted block of free text (e.g. project details), preserving line breaks. */
export function quoteBlock(text: string) {
  return `<div style="margin:0 0 24px;padding:16px 20px;background-color:${color.panel};border:1px solid ${color.border};border-left:3px solid ${color.accent};border-radius:10px;font-family:${FONT};font-size:14px;line-height:1.65;color:${color.body};white-space:pre-wrap;">${escapeHtml(text)}</div>`;
}

export function link(text: string, href: string) {
  return `<a href="${escapeHtml(href)}" style="color:#ffffff;text-decoration:underline;">${escapeHtml(text)}</a>`;
}

export function renderEmail({
  title,
  preheader,
  eyebrow,
  heading,
  body,
  footerNote,
}: {
  /** <title> of the document. */
  title: string;
  /** Inbox preview text shown after the subject line. */
  preheader: string;
  /** Small label above the heading. */
  eyebrow: string;
  heading: string;
  /** Trusted inner HTML. */
  body: string;
  /** Why the recipient got this email. */
  footerNote: string;
}) {
  const site = siteConfig.url;
  // Its own file (not /logo.png): Gmail caches images by URL, and had
  // cached the old logo at /logo.png. Change this filename if the logo
  // changes again.
  const logo = `${site}/email/logo.png`;
  const year = new Date().getFullYear();

  const socials = [
    ["LinkedIn", siteConfig.social.linkedin.href, "linkedin"],
    ["Instagram", siteConfig.social.instagram.href, "instagram"],
    ["Facebook", siteConfig.social.facebook.href, "facebook"],
    ["X", siteConfig.social.twitter.href, "x"],
  ]
    .map(
      ([name, href, icon]) =>
        `<td style="padding:0 6px;"><a href="${escapeHtml(href)}" title="Vertexa Marketing on ${name}"><img src="${site}/email/${icon}.png" width="36" height="36" alt="${name}" style="display:block;width:36px;height:36px;border:0;" /></a></td>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="color-scheme" content="light dark" />
  <meta name="supported-color-schemes" content="light dark" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${color.page};" bgcolor="${color.page}">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${color.page};">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${color.page}" style="background-color:${color.page};">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;">

          <!-- Card -->
          <tr>
            <td bgcolor="${color.card}" style="background-color:${color.card};border-radius:20px;overflow:hidden;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">

                <!-- Brand -->
                <tr>
                  <td style="padding:28px 36px 24px;">
                    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                      <td style="vertical-align:middle;padding-right:14px;">
                        <a href="${site}"><img src="${logo}" width="48" height="48" alt="Vertexa Marketing" style="display:block;width:48px;height:48px;border-radius:24px;border:0;" /></a>
                      </td>
                      <td style="vertical-align:middle;">
                        <p style="margin:0;font-family:${FONT};font-size:17px;font-weight:700;letter-spacing:0.26em;color:#ffffff;">VERTEXA</p>
                        <p style="margin:4px 0 0;font-family:${FONT};font-size:9px;letter-spacing:0.5em;color:${color.muted};">MARKETING</p>
                      </td>
                    </tr></table>
                  </td>
                </tr>
                <tr><td height="3" bgcolor="${color.accent}" style="height:3px;line-height:3px;font-size:0;background-color:${color.accent};">&nbsp;</td></tr>

                <!-- Content -->
                <tr>
                  <td style="padding:36px 36px 12px;">
                    <p style="margin:0 0 12px;font-family:${FONT};font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:${color.accent};">${escapeHtml(eyebrow)}</p>
                    <h1 style="margin:0 0 22px;font-family:${FONT};font-size:28px;line-height:1.2;font-weight:300;color:#ffffff;">${escapeHtml(heading)}</h1>
                    ${body}
                  </td>
                </tr>

                <!-- Social -->
                <tr>
                  <td align="center" style="padding:26px 36px 30px;border-top:1px solid ${color.border};">
                    <p style="margin:0 0 14px;font-family:${FONT};font-size:11px;letter-spacing:0.22em;text-transform:uppercase;color:${color.muted};">Follow Vertexa Marketing</p>
                    <table role="presentation" cellpadding="0" cellspacing="0" align="center"><tr>${socials}</tr></table>
                    <p style="margin:18px 0 0;font-family:${FONT};font-size:12px;line-height:1.6;color:${color.muted};">
                      <a href="${site}" style="color:#ffffff;text-decoration:none;">vertexamarketing.com</a>
                      &nbsp;&middot;&nbsp;
                      <a href="mailto:${siteConfig.contact.email}" style="color:#ffffff;text-decoration:none;">${siteConfig.contact.email}</a>
                    </p>
                  </td>
                </tr>

              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding:22px 16px 0;">
              <p style="margin:0 0 6px;font-family:${FONT};font-size:12px;line-height:1.6;color:#6b6b6b;">Vertexa Marketing &middot; Serving the US, UK, EU &amp; Australia</p>
              <p style="margin:0;font-family:${FONT};font-size:11px;line-height:1.6;color:#8f8f8f;">${escapeHtml(footerNote)} &copy; ${year} Vertexa Marketing.</p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
