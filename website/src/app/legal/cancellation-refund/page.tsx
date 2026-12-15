import type { Metadata } from "next";
import { LegalPageView } from "@/components/LegalPageView";
import { LEGAL_DOCS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Cancellation and Refund Policy (Pre-Launch Draft)",
  description: "Pre-launch draft Cancellation and Refund Policy for KIDA CABS pending business and legal review.",
  robots: { index: false, follow: false },
};

export default function CancellationRefundPage() {
  return <LegalPageView doc={LEGAL_DOCS["cancellation-refund"]} />;
}
