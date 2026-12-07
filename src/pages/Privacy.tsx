import { useEffect } from "react";
import { Link } from "react-router-dom";

const sections: { heading: string; body: string[] }[] = [
  {
    heading: "Who I am",
    body: ["I'm James Hutchinson, and I run James Hutchinson Languages. This page explains what happens to your information when you visit this website. If you have a question, reply to any of my emails."],
  },
  {
    heading: "The free 30 day email course",
    body: [
      "If you sign up, I collect your email address so I can send you the course. It is stored with my email provider, MailerLite, and I never sell it. You can unsubscribe from any email, and I'll stop emailing you.",
      "I also keep an anonymous count of visits and signups, using a random ID stored in your browser. It doesn't include your email address.",
    ],
  },
  {
    heading: "Booking a coaching call",
    body: [
      "Choosing a time takes you to Calendly, which handles the booking and has its own privacy policy. On the coaching page I count visits and clicks on the booking buttons, using a random ID that only lasts for your visit. I also note the link you arrived from, such as an ad or an email. None of this identifies you.",
    ],
  },
  {
    heading: "Advertising measurement (your choice)",
    body: [
      "On the course page I ask whether I can use a tool from Meta, the company behind Facebook and Instagram. If you accept, it tells Meta that you visited the page and, if you sign up, that you did, so I can see which of my adverts are working and show them to more people like you. Meta may link this to your Facebook or Instagram account if you have one.",
      "If you decline, nothing is sent to Meta, and you can still sign up for the course. You can change your choice at any time using \"Ad tracking choices\" at the bottom of the course page.",
    ],
  },
  {
    heading: "Understanding how the site is used",
    body: ["I use Hotjar to see how visitors use these pages, for example where people click and how far they scroll. It helps me make the pages clearer. Hotjar has its own privacy policy."],
  },
  {
    heading: "Your rights",
    body: ["You can ask me what information I hold about you, ask me to correct or delete it, or object to how I use it. If you're unhappy with my answer, you can complain to the Information Commissioner's Office (ico.org.uk)."],
  },
];

const Privacy = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Privacy | James Hutchinson Languages";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    return () => { document.title = previousTitle; };
  }, []);

  return (
    <main className="min-h-screen bg-gradient-hero px-5 [overflow-wrap:anywhere] sm:px-8">
      <div className="mx-auto max-w-3xl pb-16">
        <header className="py-4 sm:py-10">
          <Link to="/" className="inline-flex min-h-11 items-center rounded-sm text-base font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            James Hutchinson<span className="ml-1.5 text-primary">Languages</span>
          </Link>
        </header>
        <h1 className="text-[1.875rem] leading-[1.12] sm:text-5xl sm:leading-[1.1]">Privacy</h1>
        <p className="mt-3 text-sm text-muted-foreground">Last updated 5 December 2026</p>
        {sections.map(({ heading, body }) => (
          <section key={heading} className="mt-8" aria-labelledby={heading.replace(/\W+/g, "-")}>
            <h2 id={heading.replace(/\W+/g, "-")} className="text-xl sm:text-2xl">{heading}</h2>
            {body.map((text) => <p key={text} className="mt-3 text-base leading-relaxed text-foreground/90">{text}</p>)}
          </section>
        ))}
      </div>
    </main>
  );
};

export default Privacy;
