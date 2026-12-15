import { NextResponse } from "next/server";
import type { CaptainApplicationRecord } from "@/lib/storage";
import type { VehicleCategoryId } from "@/lib/vehicles";

const VALID_VEHICLES = new Set<VehicleCategoryId>(["bike", "auto", "mini", "sedan", "xl"]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<{
      fullName: string;
      mobile: string;
      city: string;
      vehicleCategory: VehicleCategoryId;
      licenseNumber: string;
      consentAccepted: boolean;
    }>;

    const fullName = String(body.fullName ?? "").trim();
    const mobile = String(body.mobile ?? "").replace(/\D/g, "").slice(-10);
    const city = String(body.city ?? "").trim();
    const vehicleCategory = body.vehicleCategory;
    const licenseNumber = String(body.licenseNumber ?? "").trim().toUpperCase();

    if (fullName.length < 2) {
      return NextResponse.json({ ok: false, error: "Full name is required." }, { status: 400 });
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      return NextResponse.json(
        { ok: false, error: "Enter a valid 10-digit Indian mobile number starting with 6–9." },
        { status: 400 },
      );
    }
    if (!city) {
      return NextResponse.json({ ok: false, error: "Please select a Maharashtra city or district." }, { status: 400 });
    }
    if (!vehicleCategory || !VALID_VEHICLES.has(vehicleCategory)) {
      return NextResponse.json({ ok: false, error: "Select a supported vehicle category." }, { status: 400 });
    }
    if (licenseNumber.length < 5) {
      return NextResponse.json({ ok: false, error: "Provide a valid driving licence reference." }, { status: 400 });
    }
    if (!body.consentAccepted) {
      return NextResponse.json({ ok: false, error: "Consent is required to submit your application." }, { status: 400 });
    }

    const suffix = String(Math.floor(1000 + Math.random() * 9000));
    const record: CaptainApplicationRecord = {
      referenceId: `KIDA-MH-2027-${suffix}`,
      fullName,
      mobile,
      city,
      vehicleCategory,
      licenseNumber,
      submittedAt: new Date().toISOString(),
      status: "submitted",
      notes: "Application queued for Maharashtra pre-launch verification ahead of January 1, 2027.",
    };

    return NextResponse.json({ ok: true, record }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }
}
