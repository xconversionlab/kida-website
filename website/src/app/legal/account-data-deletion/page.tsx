import type { Metadata } from "next";
import { LegalPageView } from "@/components/LegalPageView";
import { LEGAL_DOCS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Account and Data Deletion (Pre-Launch Draft)",
  description: "Pre-launch draft Account and Data Deletion policy for KIDA CABS pending business and legal review.",
  robots: { index: false, follow: false },
};

export default function AccountDataDeletionPage() {
  return <LegalPageView doc={LEGAL_DOCS["account-data-deletion"]} />;
}
