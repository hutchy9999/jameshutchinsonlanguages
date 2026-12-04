// Booking buttons are numbered down the page: 1 = top, 2 = after "What you'll leave with", 3 = offer box.
type CoachingEvent = "home_coaching_click" | "coaching_view" | "booking_button_1" | "booking_button_2" | "booking_button_3";

const endpoint = "https://server-production-d531.up.railway.app/coaching-analytics";
const storageKey = "jhl_coaching_session";
const inactivityWindow = 30 * 60 * 1000;
// Links can carry a source tag, e.g. /coaching?ref=meta_ad. It is remembered for the visit so every event carries it.
const sourceKey = "jhl_coaching_source";
let memorySource: string | undefined;

function cleanSource(value: string | null): string | undefined {
  const source = (value ?? "").trim().toLowerCase();
  return /^[a-z0-9_-]{1,40}$/.test(source) ? source : undefined;
}

function currentSource(): string | undefined {
  const params = new URLSearchParams(window.location.search);
  const fromLink = cleanSource(params.get("ref")) ?? cleanSource(params.get("utm_source"));
  if (fromLink) {
    memorySource = fromLink;
    try { sessionStorage.setItem(sourceKey, fromLink); } catch { /* In-memory source still works. */ }
    return fromLink;
  }
  try { return cleanSource(sessionStorage.getItem(sourceKey)) ?? memorySource; } catch { return memorySource; }
}
let memorySession: { id: string; lastActive: number } | undefined;

export function trackCoaching(event: CoachingEvent) {
  // Analytics must never prevent navigating to the offer or Calendly.
  try {
    const now = Date.now();
    let session = memorySession;
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey) || "null");
      if (saved && typeof saved.id === "string" && typeof saved.lastActive === "number") session = saved;
    } catch { /* In-memory tracking still works if browser storage is unavailable. */ }
    if (!session || now - session.lastActive >= inactivityWindow) session = { id: crypto.randomUUID(), lastActive: now };
    session.lastActive = now;
    memorySession = session;
    try { sessionStorage.setItem(storageKey, JSON.stringify(session)); } catch { /* Storage may be disabled. */ }
    const source = currentSource();
    const events: CoachingEvent[] = event.startsWith("booking_") ? ["coaching_view", event] : [event];
    for (const name of events) {
      void fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify({ event: name, session_id: session.id, ...(source ? { source } : {}) }),
        keepalive: true,
        credentials: "omit",
      }).catch(() => { /* Navigation remains available if tracking is blocked. */ });
    }
  } catch { /* Tracking is optional for the visitor. */ }
}
