// Fires a named GA4 event via gtag (direct, most reliable) and also pushes to
// dataLayer for any GTM triggers that need it. Automatically adds page_location.
export function trackEvent(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const enriched = {
    page_location: window.location.href,
    ...params,
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any;
  if (typeof w.gtag === "function") {
    w.gtag("event", event, enriched);
  }
  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event, ...enriched });
  }
}
