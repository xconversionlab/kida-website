import { NextResponse } from "next/server";
import { SAMPLE_APPLICATIONS } from "@/lib/storage";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const ref = (searchParams.get("ref") ?? "").trim().toUpperCase();
  const digits = (searchParams.get("mobile") ?? "").replace(/\D/g, "").slice(-10);

  if (!ref && !digits) {
    return NextResponse.json(
      { ok: false, error: "Provide a reference ID or 10-digit mobile number." },
      { status: 400 },
    );
  }

  const found =
    SAMPLE_APPLICATIONS.find(
      (item) =>
        (ref && item.referenceId.toUpperCase() === ref) ||
        (digits.length === 10 && item.mobile.endsWith(digits)),
    ) ?? null;

  return NextResponse.json({ ok: true, record: found });
}
