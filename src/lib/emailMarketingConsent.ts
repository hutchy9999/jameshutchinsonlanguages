// Separate from the advertising (Meta) choice: this is only about wider
// marketing emails. Nothing is assumed; no choice means no marketing consent.
const key = "jhl_email_marketing_consent";
export type EmailMarketingConsent = "granted" | "denied" | null;

let memoryChoice: EmailMarketingConsent = null;

export function getEmailMarketingConsent(): EmailMarketingConsent {
  if (memoryChoice) return memoryChoice;
  try {
    const saved = localStorage.getItem(key);
    return saved === "granted" || saved === "denied" ? saved : null;
  } catch { return null; }
}

export function setEmailMarketingConsent(choice: "granted" | "denied") {
  memoryChoice = choice;
  try { localStorage.setItem(key, choice); } catch { /* The choice still applies for this visit. */ }
}
