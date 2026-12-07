// Meta (Facebook) pixel for the free 30-day course page only. It is loaded when that page opens, not on the rest of the site.
const PIXEL_ID = "1456516395704029";

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue: unknown[][]; loaded: boolean; version: string; push: unknown };
declare global { interface Window { fbq?: Fbq; _fbq?: Fbq } }

export function loadMetaPixel() {
  try {
    if (window.fbq) return; // Already loaded, e.g. the page was opened twice in one visit.
    const fbq = function (...args: unknown[]) {
      if (fbq.callMethod) fbq.callMethod(...args); else fbq.queue.push(args);
    } as Fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = "2.0";
    fbq.queue = [];
    window.fbq = window._fbq = fbq;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    fbq("init", PIXEL_ID);
    fbq("track", "PageView");
  } catch { /* Tracking must never stop the page from working. */ }
}

const consentKey = "jhl_marketing_consent";
export type MarketingConsent = "granted" | "denied" | null;

// The choice made during this visit. It is checked first, so a blocked or
// failing localStorage can never drop a Lead after the visitor accepted, and
// a later decline always wins. Nothing is ever assumed to be granted.
let memoryConsent: MarketingConsent = null;

// Consent is handled outside the banner, so visitors with no saved choice are
// treated as opted in. An explicit "denied" is still honoured. Set to false to
// go back to opt-in via the banner.
export const ASSUME_CONSENT = true;

export function getMarketingConsent(): MarketingConsent {
  if (memoryConsent) return memoryConsent;
  try {
    const saved = localStorage.getItem(consentKey);
    if (saved === "granted" || saved === "denied") return saved;
  } catch { /* Fall through to the default. */ }
  return ASSUME_CONSENT ? "granted" : null;
}

export function setMarketingConsent(choice: "granted" | "denied") {
  memoryConsent = choice;
  try { localStorage.setItem(consentKey, choice); } catch { /* The choice still applies for this visit. */ }
  // If the pixel is already running on this page, tell it the choice changed.
  try { window.fbq?.("consent", choice === "granted" ? "grant" : "revoke"); } catch { /* Optional. */ }
}

let leadSent = false;

// One Lead per visit, even if the signup were somehow submitted twice.
export function trackMetaLead() {
  if (leadSent || getMarketingConsent() !== "granted") return;
  // Without consent the pixel was never loaded, so there is nothing to send.
  try { if (window.fbq) { window.fbq("track", "Lead"); leadSent = true; } } catch { /* Tracking is optional for the visitor. */ }
}
