import { NextResponse } from "next/server";

import { contactSchema } from "@/lib/contact-schema";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid contact form payload." },
      { status: 400 },
    );
  }

  return NextResponse.json({
    ok: true,
    message:
      "Contact route scaffold is in place. Replace this handler with email or provider integration.",
  });
}
