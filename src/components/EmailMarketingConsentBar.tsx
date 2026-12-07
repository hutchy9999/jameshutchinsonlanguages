import { Button } from "@/components/ui/button";

// Same look as the advertising bar. Accept and Decline look identical on purpose.
const buttonClass = "min-h-10 flex-1 bg-primary px-6 font-bold text-background hover:bg-primary/90 sm:flex-none";

export const EmailMarketingConsentBar = ({ onChoose }: { onChoose: (choice: "granted" | "denied") => void }) => (
  <div
    role="region"
    aria-label="Marketing emails choice"
    className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card px-4 py-3 shadow-book sm:px-6 sm:py-4"
  >
    <div className="mx-auto flex max-w-3xl flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <p className="text-sm leading-snug text-foreground/90">
        By clicking accept, I am happy to also receive relevant marketing emails containing language learning advice and tips.
      </p>
      <div className="flex shrink-0 gap-3">
        <Button type="button" className={buttonClass} onClick={() => onChoose("denied")}>Decline</Button>
        <Button type="button" className={buttonClass} onClick={() => onChoose("granted")}>Accept</Button>
      </div>
    </div>
  </div>
);
