import { NextResponse } from "next/server";
export async function POST() { return NextResponse.json({ ok: false, error: "Online service is not yet available. Please contact Kida at +91 7030700322." }, { status: 503 }); }
