import { Button } from "@/components/ui/button";

// Accept and Decline look identical on purpose. A slim bar; the page leaves room under it, so it never covers the form. The Meta pixel only loads after "Accept".
const buttonClass = "min-h-10 flex-1 bg-primary px-6 font-bold text-background hover:bg-primary/90 sm:flex-none";

export const MarketingConsentBar = ({ onChoose, hidden = false }: { onChoose: (choice: "granted" | "denied") => void; hidden?: boolean }) => (
  <div
    hidden={hidden}
    role="region"
    aria-label="Advertising measurement choice"
    className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-card px-4 py-3 shadow-book sm:px-6 sm:py-4"
  >
    <div className="mx-auto flex max-w-3xl flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <p className="text-sm leading-snug text-foreground/90">
        We use cookies to measure and improve our advertising. You can accept or decline without affecting your access to the free course.{" "}
        <a href={`${import.meta.env.BASE_URL}privacy`} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap underline underline-offset-2 hover:text-primary">Privacy policy<span className="sr-only"> (opens in a new tab)</span></a>
      </p>
      <div className="flex shrink-0 gap-3">
        <Button type="button" className={buttonClass} onClick={() => onChoose("denied")}>Decline</Button>
        <Button type="button" className={buttonClass} onClick={() => onChoose("granted")}>Accept</Button>
      </div>
    </div>
  </div>
);
