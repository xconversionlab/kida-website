/**
 * INTERNAL REVIEW NOTICE:
 * All legal documents below are PRE-LAUNCH DRAFTS for KIDA CABS.
 * They MUST receive formal business and legal counsel approval prior to
 * commercial publication for the January 1, 2027 Maharashtra launch.
 */

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  slug: "privacy-policy" | "terms-and-conditions" | "cancellation-refund" | "account-data-deletion";
  title: string;
  subtitle: string;
  internalStatus: string;
  sections: LegalSection[];
}

export const LEGAL_DRAFT_NOTICE =
  "INTERNAL PRE-LAUNCH DRAFT — Requires formal business and legal counsel approval before production publication for January 1, 2027.";

export const LEGAL_DOCS: Record<LegalDocument["slug"], LegalDocument> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    subtitle: "Pre-launch draft outlining personal data collection, consent, and retention principles aligned with India's Digital Personal Data Protection Act, 2023.",
    internalStatus: LEGAL_DRAFT_NOTICE,
    sections: [
      {
        heading: "1. Scope and Purpose",
        paragraphs: [
          "This draft describes how KIDA CABS (kidacabs.com) intends to handle personal information collected through the corporate website, Customer App, Captain App, WhatsApp assistant (+91 7030700322), and phone-assisted booking desk.",
          "Information submitted on this pre-launch website (such as Captain onboarding expressions of interest, launch-alert contacts, and support inquiries) is stored locally in your browser and validated through stateless API endpoints solely for pre-launch review.",
        ],
      },
      {
        heading: "2. Location & Explicit Consent",
        paragraphs: [
          "In alignment with the Kida mobility architecture, telephone calls never capture device GPS automatically. When a customer requests a WhatsApp or SMS location link, coordinates are read only after explicit user consent.",
        ],
      },
      {
        heading: "3. Payment & Financial Security",
        paragraphs: [
          "KIDA CABS will never store raw payment card numbers, CVV codes, or UPI PINs on its servers. Production digital payments will be processed exclusively through licensed Indian payment gateways with tokenization.",
        ],
      },
      {
        heading: "4. Grievance & Contact",
        paragraphs: [
          "For privacy questions or pre-launch data inquiries, contact support@kidacabs.com, grievance@kidacabs.com, or +91 7030700322.",
        ],
      },
    ],
  },
  "terms-and-conditions": {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    subtitle: "Pre-launch draft governing use of kidacabs.com, booking channels, and platform eligibility ahead of Maharashtra launch.",
    internalStatus: LEGAL_DRAFT_NOTICE,
    sections: [
      {
        heading: "1. Platform Role & Pre-Launch Status",
        paragraphs: [
          "KIDA CABS is preparing a multi-modal mobility marketplace connecting riders with independent Captains operating Bike Taxis, Auto Rickshaws, Mini Cabs, Sedan Cabs, and 7-Seater Vehicles across Maharashtra, India.",
          "Commercial ride operations are targeted for January 1, 2027. Pre-launch submissions on this portal do not create a binding transport contract or guarantee onboarding approval.",
        ],
      },
      {
        heading: "2. Rider and Captain Conduct",
        paragraphs: [
          "Riders are expected to provide accurate pickup landmarks, verify the assigned Captain name and vehicle registration plate prior to boarding, and never share OTPs, UPI PINs, or card CVVs.",
          "Captains must hold valid driving licences, commercial vehicle permits, fitness certificates, and active insurance required under Maharashtra transport regulations.",
        ],
      },
      {
        heading: "3. Supported Booking Channels",
        paragraphs: [
          "Bookings may be initiated through the Kida Customer App, official WhatsApp channel (+91 7030700322), or authorised phone-assisted booking desk, each governed by unified safety and trip-record standards.",
        ],
      },
    ],
  },
  "cancellation-refund": {
    slug: "cancellation-refund",
    title: "Cancellation and Refund Policy",
    subtitle: "Pre-launch draft describing ride cancellation windows, digital payment reversals, and cash trip rules.",
    internalStatus: LEGAL_DRAFT_NOTICE,
    sections: [
      {
        heading: "1. Pre-Assignment Cancellations",
        paragraphs: [
          "Under the planned operating framework, riders may cancel a ride request prior to Captain assignment without a cancellation fee.",
        ],
      },
      {
        heading: "2. Post-Arrival & No-Show Guidelines",
        paragraphs: [
          "Exact grace windows and nominal waiting or post-arrival cancellation schedules will be published clearly in the app and fare summary before commercial launch on January 1, 2027.",
        ],
      },
      {
        heading: "3. Digital Refunds vs. Cash Trips",
        paragraphs: [
          "Failed or duplicate digital payments (UPI, QR, card, or netbanking) will be reversed by the licensed payment gateway back to the original payment instrument per banking settlement timelines. Cash trips carry no digital refund path.",
        ],
      },
    ],
  },
  "account-data-deletion": {
    slug: "account-data-deletion",
    title: "Account and Data Deletion",
    subtitle: "Pre-launch draft explaining how riders and Captains can erase browser-stored prototype data or request account deletion.",
    internalStatus: LEGAL_DRAFT_NOTICE,
    sections: [
      {
        heading: "1. Clearing Pre-Launch Browser Submissions",
        paragraphs: [
          "Captain onboarding applications, inquiry tickets, and language preferences created on this website are saved in your browser's local storage. You can clear them directly at any time using your browser settings or the Delete Local Records action on our Support and Application Status views.",
        ],
      },
      {
        heading: "2. Production Account & Data Erasure",
        paragraphs: [
          "Prior to January 1, 2027 commercial launch, customers and Captains will be able to export or permanently delete their account profile, saved landmarks, and non-statutory trip records directly inside app settings or by submitting a verified request to grievance@kidacabs.com or +91 7030700322.",
        ],
      },
      {
        heading: "3. Statutory Retention Exceptions",
        paragraphs: [
          "Certain financial invoices, tax records, and safety incident logs may be retained solely for the minimum period required under applicable Indian tax, transport, and law-enforcement regulations.",
        ],
      },
    ],
  },
};
