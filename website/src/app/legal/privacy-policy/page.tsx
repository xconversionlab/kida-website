import type { Metadata } from "next";
import { LegalPageView } from "@/components/LegalPageView";
import { LEGAL_DOCS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy (Pre-Launch Draft)",
  description: "Pre-launch draft Privacy Policy for KIDA CABS pending business and legal review.",
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
  return <LegalPageView doc={LEGAL_DOCS["privacy-policy"]} />;
}
