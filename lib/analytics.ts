export const measurementId = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "")
  ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  : undefined;

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function startAnalytics() {
  const analytics = window as AnalyticsWindow;
  if (!analytics.gtag) {
    analytics.dataLayer ??= [];
    analytics.gtag = function () {
      // Google Tag expects argument objects in the data layer.
      analytics.dataLayer?.push(arguments);
    };
    analytics.gtag("js", new Date());
    analytics.gtag("config", measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: "",
    });
  }
}

type EventName = "page_view" | "booking_click" | "enquiry_submitted" | "enquiry_draft_prepared"
  | "telephone_click" | "instagram_click" | "portfolio_view" | "blog_engaged" | "service_engaged";

export function recordEvent(name: EventName) {
  if (!measurementId) return;
  (window as AnalyticsWindow).gtag?.("event", name, {
    page_location: location.origin + location.pathname,
    page_referrer: "",
  });
}
