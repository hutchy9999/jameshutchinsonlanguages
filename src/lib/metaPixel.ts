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

let leadSent = false;

// One Lead per visit, even if the signup were somehow submitted twice.
export function trackMetaLead() {
  if (leadSent) return;
  try { window.fbq?.("track", "Lead"); leadSent = true; } catch { /* Tracking is optional for the visitor. */ }
}
