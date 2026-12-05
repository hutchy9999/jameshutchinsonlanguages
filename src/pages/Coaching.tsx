import { useEffect, useLayoutEffect } from "react";
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import { Link, useLocation, useNavigationType } from "react-router-dom";
import { CoachingAbout } from "@/components/CoachingAbout";
import { trackCoaching } from "@/lib/coachingAnalytics";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const CALENDLY_BOOKING_URL = "https://calendly.com/james-jameshutchinsonlanguages/language-coaching";
const YOUTUBE_URL = "https://www.youtube.com/@jameshutchinsonlangs";
const priceAmount = "£40";
const priceUnit = "per 60 minute session";
const bookingButtonClass = "h-auto min-h-12 w-full whitespace-normal bg-primary px-4 py-3.5 text-lg font-bold text-background hover:bg-primary/90 sm:w-auto sm:px-8 sm:py-2 sm:text-sm";

const movingAbroadWorries = [
  "What if I mess up on the phone and can't explain what I need?",
  "I can get through a lesson, but when someone replies, my mind goes blank.",
  "I know a bit already. What should I actually practise first?",
  "I've got a move to organise. When am I supposed to fit in language practice?",
];

const introCallTakeaways = [
  "A clear view of your goals and timeframe",
  "Clarity on where you're struggling and what's getting in the way",
  "Practical ways to improve your approach",
  "A feel for how I can help, so you can decide if we're a good fit",
];

const sessionTakeaways = [
  {
    title: "Clarity on what's holding you back",
    description: "We find out why progress has stalled, so you stop spending time on what isn't working.",
  },
  {
    title: "A roadmap built around your life",
    description: "Clear priorities and a few milestones that fit your level, your time and your situation.",
  },
  {
    title: "A simple system to stay consistent",
    description: "Know what to practise and how to track it, even when motivation dips. We'll adjust the plan together as you go.",
  },
];

const offerIncludes = [
  { title: "A 60 minute one-to-one session", detail: " built around your situation" },
  { title: "Clarity on what's holding you back", detail: "" },
  { title: "A personalised roadmap", detail: " with priorities and milestones" },
  { title: "A simple system", detail: " to stay consistent and track progress" },
  { title: "Free access to Voco", detail: "" },
];

const faqs = [
  {
    question: "Can I book if I'm starting from scratch?",
    answer: "Yes. On the free 20 minute intro call, we'll talk about where you are now. If you carry on with paid sessions, we'll start with the first few conversations you're likely to have and work out what you can practise now. If you've already been learning for a while, we can focus on where you tend to get stuck.",
  },
  {
    question: "What language are the sessions in?",
    answer: "We'll talk in English, on the intro call and in paid sessions. Whatever language you're learning, I'll help you decide what to practise, how to get more comfortable speaking and how to fit it into your week.",
  },
  {
    question: "What should I bring?",
    answer: "For your intro call, just an idea of your language goals and where you're moving and when, if you have a date. If there's a conversation you keep worrying about, bring that too. It gives us somewhere concrete to start.",
  },
  {
    question: "Do I have to commit to more sessions?",
    answer: "No. Your first session is 20 minutes and it's free. After that, sessions are £40 per hour, or the equivalent in your currency, and only if you'd like to continue. We'll use that time to make a plan you can get started on yourself.",
  },
  {
    question: "How often should I do this?",
    answer: "That's up to you. Your first call is a free 20 minute intro call. If you'd like to continue, paid sessions are 1 hour, and in the first one we'll dive into your roadmap and your routine going forwards. After that, you could have a session once a week or as often as you like, so that we can work together and keep you on track and help you overcome any struggles you have.",
  },
];

const Coaching = () => {
  const { hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => { trackCoaching("coaching_view"); }, []);

  useLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "instant" });
    } else if (navigationType !== "POP") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [hash, navigationType]);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Language coaching for moving abroad | James Hutchinson";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="[overflow-wrap:anywhere]">
      <section className="bg-gradient-hero px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link to="/" className="inline-flex min-h-12 items-center gap-2 rounded-sm text-base text-muted-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-6 sm:text-sm">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            Back to home
          </Link>

          {/* Mobile order: text, video, button (the video says "click the button below"). Desktop: text and button on the left, video on the right. */}
          <div className="grid items-center gap-8 pb-12 pt-7 sm:pb-8 sm:pt-4 md:grid-cols-[1fr_1fr] md:gap-y-0 md:pb-12 md:pt-8 lg:gap-x-12">
            <div className="md:col-start-1 md:row-start-1 md:self-end">
              <p className="mb-4 font-semibold text-primary">One-to-one language coaching</p>
              <h1 className="text-4xl leading-[1.12] min-[380px]:text-[2.625rem] sm:text-4xl sm:leading-[1.1] lg:text-5xl">
                Feel more at home <span className="mt-1 block text-primary sm:mt-0 sm:inline">when you move abroad.</span>
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/90 sm:mt-5">
                Being in a country where you don't know the language can feel isolating and make everyday tasks difficult. This is where I come in.
              </p>
            </div>
            <video
              className="aspect-video w-full rounded-2xl bg-black object-cover shadow-book md:col-start-2 md:row-span-2 md:row-start-1 md:justify-self-end"
              src="/coaching-intro.mp4"
              poster="/coaching-intro-poster.jpg"
              autoPlay
              muted
              playsInline
              controls
              preload="auto"
              aria-label="James introduces one-to-one language coaching"
            />
            <div className="-mt-2 md:col-start-1 md:row-start-2 md:mt-7 md:self-start">
              <Button asChild size="lg" className={bookingButtonClass}>
                <a href={CALENDLY_BOOKING_URL} onClick={() => trackCoaching("booking_button_1")}>Book free session <ArrowRight aria-hidden="true" /></a>
              </Button>
              <p className="mt-3 text-center text-sm text-muted-foreground sm:text-left">Your first 20 minute intro call is free</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card px-4 py-10 sm:px-6 sm:py-8 md:py-12" aria-labelledby="audience-heading">
        <div className="mx-auto grid max-w-6xl gap-6 sm:gap-5 lg:grid-cols-[2fr_3fr] lg:gap-10">
          <div>
            <h2 id="audience-heading" className="text-[2rem] leading-tight sm:text-4xl">Who is this for?</h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted-foreground sm:mt-3 sm:text-base">
              You're moving abroad soon, or you're already there, and you still feel nervous about using the language day to day.
            </p>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 sm:gap-4">
            {movingAbroadWorries.map((worry) => (
              <li key={worry} className="border-l-2 border-primary/70 pl-4 text-lg leading-relaxed text-foreground/90 sm:pl-3 sm:text-base">
                &ldquo;{worry}&rdquo;
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-4 py-12 sm:px-6 md:py-16" aria-labelledby="session-heading">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 id="session-heading" className="text-[2rem] leading-tight sm:text-4xl">What you'll <span className="text-primary">leave with</span></h2>
          </div>
          <div className="mt-8 rounded-2xl border border-primary/40 bg-card p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-primary">Your first call &middot; Free</p>
            <h3 className="mt-1 text-2xl">20 minute intro call</h3>
            <p className="mt-2.5 text-lg leading-relaxed text-muted-foreground">
              A relaxed video call to talk about your language goals, what you're struggling with and your timeline if you have one. You'll leave with:
            </p>
            <ul className="mt-5 space-y-3.5">
              {introCallTakeaways.map((item) => (
                <li key={item} className="flex items-start gap-3.5 leading-relaxed text-foreground/90">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20">
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-muted-foreground">No obligation to book a paid session, and no subscription or commitment.</p>
          </div>
          <div className="mt-10 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-primary">If you'd like to continue &middot; Paid session</p>
            <h3 className="mt-1 text-2xl">In your 60 minute session, you'll leave with three things</h3>
          </div>
          <ol className="mt-6 space-y-4">
            {sessionTakeaways.map(({ title, description }, index) => (
              <li key={title} className="grid grid-cols-[2.75rem_1fr] items-start gap-4 rounded-2xl border bg-card p-5 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:p-6">
                <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/15 text-xl font-bold text-primary sm:h-12 sm:w-12">{index + 1}</span>
                <div>
                  <h3 className="text-xl">{title}</h3>
                  <p className="mt-1.5 leading-relaxed text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-4 rounded-2xl border bg-card p-6 sm:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-primary">Included with your paid sessions</p>
            <h3 className="mt-1 text-2xl">Free access to Voco</h3>
            <p className="mt-2.5 text-lg leading-relaxed text-muted-foreground">
              Voco is a platform I built for practising speaking another language in a relaxed environment. After a paid session, you'll use it to rehearse the situations we picked together, like calling a landlord or chatting to a new neighbour.
            </p>
          </div>
          <div className="mt-8 text-center">
            <Button asChild size="lg" className={bookingButtonClass}>
              <a href={CALENDLY_BOOKING_URL} onClick={() => trackCoaching("booking_button_2")}>Book free session <ArrowRight aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </section>

      <CoachingAbout />

      <section className="px-4 py-14 sm:px-6 sm:py-20" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="faq-heading" className="text-3xl sm:text-4xl">A few questions you might have</h2>
          <Accordion type="single" collapsible className="mt-5">
            {faqs.map(({ question, answer }) => (
              <AccordionItem key={question} value={question}>
                <AccordionTrigger className="gap-4 py-5 text-left text-lg hover:text-primary">{question}</AccordionTrigger>
                <AccordionContent className="max-w-2xl text-base leading-relaxed text-muted-foreground">{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="book" tabIndex={-1} className="scroll-mt-6 px-4 pb-16 sm:px-6 sm:pb-20" aria-labelledby="booking-heading">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="booking-heading" className="text-[2rem] leading-[1.1] sm:text-5xl">
            Imagine feeling like you <span className="text-primary">belong where you live.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Chatting to a neighbour, asking for help, joining in at dinner. Whether you're about to move or already there, get ready for those moments so they start to feel normal.
          </p>
          <div className="mt-8 rounded-2xl border border-primary/40 bg-gradient-hero px-5 py-8 text-left shadow-book sm:p-10">
            <h3 className="text-center text-2xl sm:text-3xl">Your one-to-one coaching session</h3>
            <p className="mt-4 text-center text-xl font-semibold text-primary sm:text-2xl">Your first session is 20 minutes and it's free.</p>
            <p className="mt-6 text-center text-lg text-muted-foreground">If you'd like to continue after that, each session is:</p>
            <p className="mt-2 text-center">
              <span className="block text-6xl font-extrabold leading-none tracking-tight sm:text-7xl">{priceAmount}</span>
              <span className="mt-2 block text-lg text-muted-foreground">{priceUnit}</span>
            </p>
            <p className="mx-auto mb-7 mt-5 max-w-md text-center text-muted-foreground">
              One hour to work out what to practise, and a plan you can start on straight away.
            </p>
            <ul className="mb-8 space-y-4">
              {offerIncludes.map(({ title, detail }) => (
                <li key={title} className="flex items-start gap-3.5 leading-relaxed text-foreground/90">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/20">
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                  </span>
                  <span><strong className="font-semibold text-foreground">{title}</strong>{detail}</span>
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className={`${bookingButtonClass} mx-auto flex max-w-md`}>
              <a href={CALENDLY_BOOKING_URL} onClick={() => trackCoaching("booking_button_3")}>Book free session <ArrowRight aria-hidden="true" /></a>
            </Button>
            <p className="mt-4 text-center text-sm text-muted-foreground">No commitment to more sessions</p>
          </div>
          <p className="mt-6 text-muted-foreground">
            For more advice on language learning,{" "}
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-sm font-medium underline underline-offset-4 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-0"
            >
              visit my YouTube channel <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" /><span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Coaching;
