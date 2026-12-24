import type { AttributionData } from "@/types";

/**
 * Static-site form service configuration.
 *
 * This project intentionally has NO custom backend or database.
 * Connect a frontend-compatible form endpoint such as Formspree or Getform:
 *
 *   NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT=https://formspree.io/f/your-form-id
 *   or
 *   NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT=https://getform.io/f/your-form-id
 *
 * When this environment variable is not set, the form remains fully usable
 * for validation and step-by-step navigation, but displays a clear
 * configuration message rather than falsely reporting a successful submission.
 */
export const ENQUIRY_FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT?.trim() || "";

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
