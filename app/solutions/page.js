import {
  Stethoscope, Scale, Shield, Scissors, Zap, Droplet, Home as HomeIcon, CheckCircle2,
} from "lucide-react";
import { Container, Reveal, Eyebrow, Button } from "@/components/ui";

export const metadata = {
  title: "Solutions by Industry",
  description:
    "See how VoicePilot's AI receptionist works for dental, medical, legal, security, salon, HVAC, plumbing, and real estate businesses.",
};

const SOLUTIONS = [
  {
    icon: Stethoscope,
    industry: "Dental",
    headline: "Fill the chair, not the voicemail box.",
    desc: "Patients call about pain, cleanings, or availability at all hours. VoicePilot answers immediately, books the visit, and flags urgent cases for your front desk.",
    points: ["Books and reschedules appointments", "Flags emergency calls for immediate attention", "Answers insurance and hours questions"],
  },
  {
    icon: Stethoscope,
    industry: "Medical",
    headline: "Handle patient call volume without adding headcount.",
    desc: "From appointment requests to prescription questions, VoicePilot triages calls so your clinical staff can focus on patients in the room.",
    points: ["Routes urgent calls to on-call staff", "Schedules and confirms appointments", "Reduces no-shows with reminders"],
  },
  {
    icon: Scale,
    industry: "Law Firm",
    headline: "Never miss a new client inquiry again.",
    desc: "Prospective clients rarely call twice. VoicePilot answers immediately, captures case details, and books a consultation before they call a competitor.",
    points: ["Captures case type and urgency", "Books consultations automatically", "Filters spam and sales calls"],
  },
  {
    icon: Shield,
    industry: "Security",
    headline: "Turn every inquiry into a quoted job.",
    desc: "Whether it's a homeowner asking about cameras or a business requesting a site visit, VoicePilot qualifies the request and gets it in front of your sales team fast.",
    points: ["Explains services and coverage areas", "Books consultations and site visits", "Escalates urgent security concerns"],
  },
  {
    icon: Scissors,
    industry: "Salon",
    headline: "Keep every chair booked, automatically.",
    desc: "Clients calling mid-appointment or after hours no longer hit voicemail. VoicePilot checks availability and books them in on the spot.",
    points: ["Real-time appointment booking", "Handles rescheduling and cancellations", "Answers service and pricing questions"],
  },
  {
    icon: Zap,
    industry: "HVAC",
    headline: "Capture emergency calls before they hang up.",
    desc: "A no-heat call in winter won't wait. VoicePilot answers instantly, gathers the details, and gets urgent jobs scheduled or dispatched.",
    points: ["Prioritizes emergency requests", "Books maintenance and repair visits", "Collects address and issue details up front"],
  },
  {
    icon: Droplet,
    industry: "Plumbing",
    headline: "Answer every call, even mid-job.",
    desc: "Your team can't answer the phone with their hands full. VoicePilot picks up, qualifies the job, and books it while your crew keeps working.",
    points: ["Handles emergency and routine requests", "Books service windows automatically", "Sends job details straight to your team"],
  },
  {
    icon: HomeIcon,
    industry: "Real Estate",
    headline: "Qualify buyers and schedule showings 24/7.",
    desc: "Listings get calls at all hours. VoicePilot answers questions about properties, qualifies buyer intent, and books showings without you lifting a finger.",
    points: ["Answers property and listing questions", "Books showings on your calendar", "Qualifies serious buyers from browsers"],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-radial-glow py-20">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_5%,transparent_70%)]" />
        <Container className="relative max-w-2xl text-center">
          <Reveal>
            <Eyebrow>Solutions</Eyebrow>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Built for how your business actually runs.
            </h1>
            <p className="mt-5 text-lg text-ink-soft">
              VoicePilot adapts to your industry's calls — from emergency
              service requests to new client inquiries.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pb-24">
        <Container className="space-y-6">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.industry} delay={(i % 4) * 0.05}>
              <div className="grid gap-8 rounded-3xl border border-line bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-ink/5 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-start">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-signal">
                  <s.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-mono-tag text-[11px] font-medium uppercase tracking-[0.14em] text-signal">
                    {s.industry}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-ink">
                    {s.headline}
                  </h2>
                  <p className="mt-3 max-w-2xl text-ink-soft leading-relaxed">
                    {s.desc}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-ink-faint">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <Reveal className="rounded-3xl border border-line bg-ink px-8 py-14 text-center text-white sm:px-16">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Don&rsquo;t see your industry? VoicePilot still fits.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-white/60">
              We build custom workflows for auto repair, home services, and
              more. Tell us how your business runs and we&rsquo;ll tailor it.
            </p>
            <div className="mt-8">
              <Button href="/request-demo" variant="accent" size="lg">
                Request Personalized Demo
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
