import { NextResponse } from "next/server";
import type { InquiryRecord } from "@/lib/storage";

const ALLOWED_CHANNELS = new Set<InquiryRecord["channel"]>([
  "customer_support",
  "captain_support",
  "partnership",
  "career",
  "contact",
  "launch_notify",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<InquiryRecord>;
    const channel = body.channel;
    const name = String(body.name ?? "").trim();
    const contact = String(body.contact ?? "").trim();
    const subject = String(body.subject ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!channel || !ALLOWED_CHANNELS.has(channel)) {
      return NextResponse.json({ ok: false, error: "Invalid inquiry channel." }, { status: 400 });
    }
    if (name.length < 2 || contact.length < 5 || !subject || message.length < 5) {
      return NextResponse.json({ ok: false, error: "Please complete all required fields." }, { status: 400 });
    }

    const record: InquiryRecord = {
      ticketId: `KIDA-REQ-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
      channel,
      name,
      contact,
      subject,
      message,
      submittedAt: new Date().toISOString(),
    };

    return NextResponse.json({ ok: true, record }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}
