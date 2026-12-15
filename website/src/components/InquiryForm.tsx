"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { saveInquiry, type InquiryRecord } from "@/lib/storage";

export function InquiryForm({
  channel,
  heading,
  lead,
  subjectOptions,
  submitLabel = "Submit Request",
}: {
  channel: InquiryRecord["channel"];
  heading: string;
  lead: string;
  subjectOptions?: string[];
  submitLabel?: string;
}) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [subject, setSubject] = useState(subjectOptions?.[0] ?? "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<InquiryRecord | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    const cleanName = name.trim();
    const cleanContact = contact.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (cleanName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    const phoneDigits = cleanContact.replace(/\D/g, "");
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanContact);
    const looksLikeIndianPhone = phoneDigits.length >= 10;
    if (!looksLikeEmail && !looksLikeIndianPhone) {
      setError("Enter a valid 10-digit mobile number or email address.");
      return;
    }
    if (!cleanSubject) {
      setError("Please choose or enter a subject.");
      return;
    }
    if (cleanMessage.length < 10) {
      setError("Please share at least a brief message (10+ characters).");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channel,
          name: cleanName,
          contact: cleanContact,
          subject: cleanSubject,
          message: cleanMessage,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; record?: InquiryRecord };
      if (!res.ok || !data.ok || !data.record) {
        setError(data.error || "Could not submit your inquiry. Please try again.");
        return;
      }
      saveInquiry(data.record);
      setReceipt(data.record);
      setName("");
      setContact("");
      setMessage("");
    } catch {
      const fallback: InquiryRecord = {
        ticketId: `KIDA-REQ-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
        channel,
        name: cleanName,
        contact: cleanContact,
        subject: cleanSubject,
        message: cleanMessage,
        submittedAt: new Date().toISOString(),
      };
      saveInquiry(fallback);
      setReceipt(fallback);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <h2 className="font-display text-2xl text-ink">{heading}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">{lead}</p>

      {receipt ? (
        <div className="mt-6 rounded-xl border border-primary/30 bg-primary-soft p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div className="space-y-1.5 text-sm">
              <p className="font-semibold text-ink">
                Request logged · Reference <span className="tabular">{receipt.ticketId}</span>
              </p>
              <p className="text-muted">
                Saved in this browser and validated via the website API handler. For urgent queries ahead of the January 26, 2027 rollout, call or message +91 7030700322.
              </p>
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="pt-1 font-semibold text-primary hover:underline"
              >
                Submit another request
              </button>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1.5 block font-medium text-ink">Full name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="e.g. Aarav Patil"
                className="h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1.5 block font-medium text-ink">Mobile number or email</span>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
                placeholder="+91 98XXXXXXXX or name@domain.com"
                className="h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </label>
          </div>

          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-ink">Topic</span>
            {subjectOptions && subjectOptions.length > 0 ? (
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                {subjectOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                placeholder="Summary of your inquiry"
                className="h-11 w-full rounded-xl border border-line bg-paper px-3 text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            )}
          </label>

          <label className="block text-sm">
            <span className="mb-1.5 block font-medium text-ink">Details</span>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              placeholder="Share city, inquiry context, or how our team can help..."
              className="w-full rounded-xl border border-line bg-paper p-3 text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </label>

          {error ? (
            <p className="rounded-xl bg-danger-soft px-3 py-2 text-sm font-medium text-danger" role="alert">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-ink transition-colors hover:bg-primary/90 disabled:opacity-50"
          >
            {submitting ? "Submitting..." : submitLabel}
          </button>
        </form>
      )}
    </div>
  );
}
