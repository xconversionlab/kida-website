import type { VehicleCategoryId } from "./vehicles";

export interface CaptainApplicationRecord {
  referenceId: string;
  fullName: string;
  mobile: string;
  city: string;
  vehicleCategory: VehicleCategoryId;
  licenseNumber: string;
  submittedAt: string;
  status: "submitted" | "document_review" | "ready_for_orientation";
  notes: string;
}

export interface InquiryRecord {
  ticketId: string;
  channel: "customer_support" | "captain_support" | "partnership" | "career" | "contact" | "launch_notify";
  name: string;
  contact: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const CAPTAIN_STORAGE_KEY = "kida_cabs_captain_apps_v1";
const INQUIRY_STORAGE_KEY = "kida_cabs_inquiries_v1";
const LOCALE_STORAGE_KEY = "kida_cabs_locale_v1";

export const SAMPLE_APPLICATIONS: CaptainApplicationRecord[] = [
  {
    referenceId: "KIDA-MH-2027-0104",
    fullName: "Prashant Deshmukh",
    mobile: "9822000104",
    city: "Pune",
    vehicleCategory: "auto",
    licenseNumber: "MH12-SAMPLE-0104",
    submittedAt: "2026-12-02T10:30:00.000Z",
    status: "document_review",
    notes: "Sample preview record: Driving licence and commercial permit under regional desk review.",
  },
  {
    referenceId: "KIDA-MH-2027-0219",
    fullName: "Snehal Kulkarni",
    mobile: "9823000219",
    city: "Nagpur",
    vehicleCategory: "sedan",
    licenseNumber: "MH31-SAMPLE-0219",
    submittedAt: "2026-12-08T14:15:00.000Z",
    status: "ready_for_orientation",
    notes: "Sample preview record: Documents verified. Scheduled for Maharashtra launch orientation prior to Jan 1, 2027.",
  },
];

export function readStoredLocale(): "en" | "mr" | "hi" | null {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  return v === "en" || v === "mr" || v === "hi" ? v : null;
}

export function writeStoredLocale(locale: "en" | "mr" | "hi"): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
}

export function listCaptainApplications(): CaptainApplicationRecord[] {
  if (typeof window === "undefined") return SAMPLE_APPLICATIONS;
  try {
    const raw = window.localStorage.getItem(CAPTAIN_STORAGE_KEY);
    if (!raw) return SAMPLE_APPLICATIONS;
    const parsed = JSON.parse(raw) as CaptainApplicationRecord[];
    return Array.isArray(parsed) ? [...parsed, ...SAMPLE_APPLICATIONS] : SAMPLE_APPLICATIONS;
  } catch {
    return SAMPLE_APPLICATIONS;
  }
}

export function saveCaptainApplication(record: CaptainApplicationRecord): void {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(CAPTAIN_STORAGE_KEY);
    const existing = raw ? (JSON.parse(raw) as CaptainApplicationRecord[]) : [];
    const next = [record, ...(Array.isArray(existing) ? existing.filter((r) => r.referenceId !== record.referenceId) : [])];
    window.localStorage.setItem(CAPTAIN_STORAGE_KEY, JSON.stringify(next.slice(0, 25)));
  } catch {
    // ignore storage quota errors
  }
}

export function findCaptainApplication(query: string): CaptainApplicationRecord | null {
  const clean = query.trim().toUpperCase();
  const digits = query.replace(/\D/g, "").slice(-10);
  if (!clean && !digits) return null;
  const all = listCaptainApplications();
  return (
    all.find(
      (item) =>
        item.referenceId.toUpperCase() === clean ||
        (digits.length === 10 && item.mobile.endsWith(digits)),
    ) ?? null
  );
}

export function listInquiries(): InquiryRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(INQUIRY_STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as InquiryRecord[]) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInquiry(record: InquiryRecord): void {
  if (typeof window === "undefined") return;
  try {
    const existing = listInquiries();
    const next = [record, ...existing].slice(0, 30);
    window.localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
}
