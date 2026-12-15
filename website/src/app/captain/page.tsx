import Link from "next/link";
import { BRAND, whatsappUrl } from "@/lib/brand";
import { MediaFrame } from "@/components/MediaFrame";
export default function CaptainPage() {
  return <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
    <div className="grid gap-10 lg:grid-cols-2">
      <div><p className="text-sm font-semibold text-primary">Captain onboarding · Target launch {BRAND.launchDate}</p><h1 className="mt-4 font-display text-5xl text-ink">Drive with KIDA CABS.</h1><p className="mt-4 text-muted">Apply for Auto Rickshaw, Mini Cab, Sedan or 7-Seater opportunities in Maharashtra. Use your secure Kida Captain account to apply, upload documents and check your application. All approvals are handled by Kida Operations.</p><div className="mt-8 flex flex-wrap gap-3"><a className="rounded-xl bg-primary px-6 py-3 font-semibold text-primary-ink" href={BRAND.captainPortalUrl}>Register or sign in securely</a><Link className="rounded-xl border border-line px-6 py-3 font-semibold" href="/application-status">Check application status</Link></div><p className="mt-4 text-sm text-muted">You will continue in the official Kida Captain portal. Do not send identity documents through WhatsApp.</p></div>
      <MediaFrame src="/images/captain-portrait.jpg" alt="Commercial driver beside a cab" className="aspect-[4/3]" priority />
    </div>
    <section className="mt-12 grid gap-5 sm:grid-cols-3">{[{title:"01. Create your account",body:"Register or sign in with your Kida Captain credentials."},{title:"02. Complete verification",body:"Enter your vehicle details and upload your photograph, licence, registration, insurance and applicable permits securely."},{title:"03. Operations review",body:"Check your application in the same account. Approval and activation remain subject to Kida's verification and eligibility requirements."}].map(step=><article key={step.title} className="rounded-2xl border border-line bg-surface p-6"><h2 className="font-display text-xl">{step.title}</h2><p className="mt-2 text-muted">{step.body}</p></article>)}</section>
    <div className="mt-8 flex gap-4"><a className="font-semibold text-primary" href={whatsappUrl("Hello KIDA CABS, I need help with Captain onboarding.")}>WhatsApp onboarding assistance</a><a className="font-semibold" href={BRAND.contactTel}>Call {BRAND.contactDisplay}</a></div>
  </div>;
}
