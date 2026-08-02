import { NextResponse } from "next/server";
import { Resend } from "resend";

import { contactSchema } from "@/lib/contact-schema";

export const runtime = "edge";

const SUCCESS_MESSAGE = "Thanks — your message has been sent. We will be in touch soon.";

function response(body: Record<string, string | boolean>, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return response({ ok: false, error: "Please submit the form again." }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return response(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Please check the form and try again.",
      },
      400,
    );
  }

  if (parsed.data.website) {
    return response({ ok: true, message: SUCCESS_MESSAGE });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const recipient = process.env.CONTACT_RECIPIENT_EMAIL;

  if (!apiKey || !from || !recipient) {
    console.error("Contact email service is not configured.");
    return response(
      {
        ok: false,
        error: "The contact service is temporarily unavailable. Please try again later.",
      },
      503,
    );
  }

  const resend = new Resend(apiKey);
  try {
    const { error } = await resend.emails.send({
      from,
      to: [recipient],
      replyTo: parsed.data.email,
      subject: `Website contact: ${parsed.data.subject}`,
      text: [
        `Name: ${parsed.data.fullName}`,
        `Email: ${parsed.data.email}`,
        `Subject: ${parsed.data.subject}`,
        "",
        parsed.data.message,
      ].join("\n"),
    });

    if (error) {
      console.error("Contact email delivery failed.", { name: error.name });
      return response(
        { ok: false, error: "We could not send your message. Please try again later." },
        502,
      );
    }
  } catch (error) {
    console.error("Contact email provider request failed.", {
      name: error instanceof Error ? error.name : "UnknownError",
    });
    return response(
      { ok: false, error: "We could not send your message. Please try again later." },
      502,
    );
  }

  return response({ ok: true, message: SUCCESS_MESSAGE });
}
