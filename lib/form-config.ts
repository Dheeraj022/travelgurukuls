import type { AttributionData } from "@/types";

/**
 * Enquiry form endpoint configuration.
 *
 * Defaults to the built-in Next.js SMTP API route (`/api/enquiry`) powered by
 * Nodemailer + Gmail SMTP using server-side environment variables:
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO_EMAILS
 *
 * Optionally override with an external service URL (e.g. Formspree / Getform)
 * via NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT.
 */
export const ENQUIRY_FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT?.trim() || "/api/enquiry";

export function isEnquiryFormConfigured(): boolean {
  return ENQUIRY_FORM_ENDPOINT.length > 0;
}

export function getAttributionData(): AttributionData {
  if (typeof window === "undefined") {
    return {
      landingPage: "",
      referrer: "",
      utmSource: "",
      utmMedium: "",
      utmCampaign: "",
      utmTerm: "",
      utmContent: "",
      gclid: "",
      fbclid: "",
    };
  }

  const params = new URLSearchParams(window.location.search);

  return {
    landingPage: window.location.href,
    referrer: document.referrer || "",
    utmSource: params.get("utm_source") || "",
    utmMedium: params.get("utm_medium") || "",
    utmCampaign: params.get("utm_campaign") || "",
    utmTerm: params.get("utm_term") || "",
    utmContent: params.get("utm_content") || "",
    gclid: params.get("gclid") || "",
    fbclid: params.get("fbclid") || "",
  };
}
