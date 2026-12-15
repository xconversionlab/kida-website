import type { Metadata } from "next";
import { LegalPageView } from "@/components/LegalPageView";
import { LEGAL_DOCS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms and Conditions (Pre-Launch Draft)",
  description: "Pre-launch draft Terms and Conditions for KIDA CABS pending business and legal review.",
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return <LegalPageView doc={LEGAL_DOCS["terms-and-conditions"]} />;
}
