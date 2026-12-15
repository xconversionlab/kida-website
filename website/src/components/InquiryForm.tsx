"use client";
import { BRAND, whatsappUrl } from "@/lib/brand";
import type { InquiryRecord } from "@/lib/storage";
import { useState, type FormEvent } from "react";
export function InquiryForm({channel,heading,subjectOptions,submitLabel}: {channel: InquiryRecord["channel"];heading:string;lead:string;subjectOptions?:string[];submitLabel?:string}) {
 const [subject,setSubject]=useState(subjectOptions?.[0]??"General enquiry");
 const [message,setMessage]=useState("");
 const support=channel==="customer_support"||channel==="captain_support";
 function send(e:FormEvent){e.preventDefault();const url=whatsappUrl("Hello KIDA CABS, "+subject+"\n"+message.trim());window.location.assign(url);}
 return <section className="rounded-2xl border border-line bg-surface p-6 sm:p-8"><h2 className="font-display text-2xl">{heading}</h2>
 {support&&<div className="mt-4"><p className="text-sm text-muted">{channel==="customer_support"?"For an account-backed support ticket, open the Kida customer portal, sign in and choose Help / Support.":"For application and account questions, sign in to the Kida Captain portal."}</p><a className="mt-3 inline-block rounded-xl bg-primary px-4 py-3 font-semibold text-primary-ink" href={channel==="captain_support"?BRAND.captainPortalUrl:BRAND.appPrototypeUrl}>Open secure Kida portal</a></div>}
 <p className="mt-4 text-sm text-muted">For direct assistance, prepare a WhatsApp message below. You must send the message in WhatsApp; this page does not create a ticket. Do not include passwords, payment details or identity documents.</p>
 <form onSubmit={send} className="mt-5 space-y-4"><label className="block text-sm font-medium">Topic{subjectOptions?.length?<select className="mt-1 w-full rounded-xl border border-line bg-paper p-3" value={subject} onChange={e=>setSubject(e.target.value)}>{subjectOptions.map(s=><option key={s}>{s}</option>)}</select>:<input required maxLength={100} className="mt-1 w-full rounded-xl border border-line bg-paper p-3" value={subject} onChange={e=>setSubject(e.target.value)}/>}</label><label className="block text-sm font-medium">Message<textarea required minLength={5} maxLength={1000} className="mt-1 w-full rounded-xl border border-line bg-paper p-3" rows={4} value={message} onChange={e=>setMessage(e.target.value)}/></label><button type="submit" className="rounded-xl bg-primary px-5 py-3 font-semibold text-primary-ink">Continue to WhatsApp</button></form><a className="mt-4 inline-block text-sm font-semibold" href={BRAND.contactTel}>Call {BRAND.contactDisplay}</a></section>;
}
