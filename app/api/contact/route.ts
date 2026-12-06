import { NextResponse } from "next/server";
import { z } from "zod";

import {
  addContactToBrevoList,
  sendLeadConfirmationEmail,
  sendLeadNotificationEmail,
} from "@/lib/brevo";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

const contactRequestSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  company: z.string().optional(),
  phone: z.string().optional(),
  service: z.string().min(1),
  budget: z.string().optional(),
  details: z.string().min(20),
  referenceNumber: z.string().min(1),
});

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = contactRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid form data." },
      { status: 400 }
    );
  }

  const { details, ...rest } = parsed.data;
  const leadData = {
    ...rest,
    projectDetails: details,
    submissionSource: "Contact Page" as const,
  };

  const [notified] = await Promise.all([
    sendLeadNotificationEmail(leadData),
    addContactToBrevoList(leadData),
  ]);

  // The notification email is how the lead actually reaches us. If it
  // failed, say so: the form then shows an error with our email address
  // instead of a success message for a request nobody will see.
  if (!notified) {
    return NextResponse.json(
      { error: "We couldn't send your request right now." },
      { status: 502 }
    );
  }

  // Only once the lead has reached us: confirm receipt to the visitor.
  await sendLeadConfirmationEmail(leadData);

  return NextResponse.json({ success: true });
}
