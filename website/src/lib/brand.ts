export const BRAND = {
  name: "KIDA CABS",
  shortName: "Kida",
  shortNameMr: "किडा",
  bilingualWordmark: "Kida | किडा",
  legalName: "Transportation Services and Roadlines Pvt. Ltd.",
  legalNameMr: "वाहतूक सेवा आणि रोडलाईन्स प्रा. लि.",
  domain: "https://kidacabs.com",
  contactDisplay: "+91 9588618904",
  contactTel: "tel:+919588618904",
  whatsappNumber: "917030700322",
  whatsappDisplay: "+91 7030700322",
  launchDate: "January 26, 2027",
  market: "Maharashtra, India",
  supportEmail: "support@kidacabs.com",
  partnersEmail: "partners@kidacabs.com",
  careersEmail: "careers@kidacabs.com",
  grievanceEmail: "grievance@kidacabs.com",
  appPrototypeUrl: process.env.NEXT_PUBLIC_APP_URL || "https://kida-customer-prototype.vercel.app",
  captainPortalUrl: process.env.NEXT_PUBLIC_CAPTAIN_URL || "https://kida-customer-prototype.vercel.app/captain",
} as const;

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${BRAND.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
