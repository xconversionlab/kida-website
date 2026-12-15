import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { LocaleProvider } from "@/components/LocaleProvider";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BRAND } from "@/lib/brand";
import { PremiumMotion } from "@/components/PremiumExperience";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: {
    default: "KIDA CABS — Your City. Your Journey. Your Kida.",
    template: "%s | KIDA CABS",
  },
  description:
    "KIDA CABS is Maharashtra's connected mobility platform launching January 26, 2027 — Auto Rickshaw, Mini, Sedan, and 7-Seater rides via app, WhatsApp, and phone.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "KIDA CABS — Your City. Your Journey. Your Kida.",
    description:
      "Connecting people, places and possibilities across Maharashtra. Launching January 26, 2027.",
    url: BRAND.domain,
    siteName: BRAND.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${devanagari.variable}`}>
      <body className="flex min-h-dvh flex-col bg-paper text-ink antialiased">
        <LocaleProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <PremiumMotion />
        </LocaleProvider>
      </body>
    </html>
  );
}
