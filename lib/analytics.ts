export const analyticsConfig = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || "",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID?.trim() || "",
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim() || "",
  googleAdsConversionLabel:
    process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL?.trim() || "",
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "",
  clarityId: process.env.NEXT_PUBLIC_CLARITY_ID?.trim() || "",
} as const;

export type AnalyticsEventName =
  | "view_destination"
  | "view_package"
  | "click_call"
  | "click_whatsapp"
  | "begin_enquiry"
  | "submit_enquiry"
  | "generate_lead";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Safely dispatches analytics events only when corresponding tracking scripts
 * are configured and loaded. Never throws in static/unconfigured environments.
 */
export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean | undefined> = {}
): void {
  if (typeof window === "undefined") return;

  // Google Tag Manager dataLayer
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...params,
    });
  }

  // GA4 / Google Ads via gtag
  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);

    if (
      eventName === "generate_lead" &&
      analyticsConfig.googleAdsId &&
      analyticsConfig.googleAdsConversionLabel
    ) {
      window.gtag("event", "conversion", {
        send_to: `${analyticsConfig.googleAdsId}/${analyticsConfig.googleAdsConversionLabel}`,
      });
    }
  }

  // Meta Pixel
  if (typeof window.fbq === "function") {
    if (eventName === "generate_lead") {
      window.fbq("track", "Lead", params);
    } else if (eventName === "click_whatsapp" || eventName === "click_call") {
      window.fbq("track", "Contact", { method: eventName, ...params });
    } else {
      window.fbq("trackCustom", eventName, params);
    }
  }
}
