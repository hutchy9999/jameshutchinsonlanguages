import { Button } from "@/components/ui/button";

// Accept and Decline look identical on purpose. A slim bar; the page leaves room under it, so it never covers the form. The Meta pixel only loads after "Accept".
const buttonClass = "min-h-11 flex-1 bg-primary px-6 font-bold text-background hover:bg-primary/90 sm:flex-none";

export const MarketingConsentBar = ({ onChoose }: { onChoose: (choice: "granted" | "denied") => void }) => (
  <div
    role="region"
    aria-label="Advertising measurement choice"
    className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card px-4 py-4 shadow-book sm:px-6"
  >
    <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <p className="text-sm leading-relaxed text-foreground/90">
        I'd like to use a Meta pixel to see which of my ads bring people to this page. Is that OK?
      </p>
      <div className="flex shrink-0 gap-3">
        <Button type="button" className={buttonClass} onClick={() => onChoose("denied")}>Decline</Button>
        <Button type="button" className={buttonClass} onClick={() => onChoose("granted")}>Accept</Button>
      </div>
    </div>
  </div>
);
