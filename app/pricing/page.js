import { Building2, PhoneCall, Puzzle, CalendarCheck, Languages, Workflow, ArrowRight } from "lucide-react";
import { Container, Reveal, Eyebrow, Button } from "@/components/ui";

export const metadata = {
  title: "Pricing",
  description:
    "VoicePilot pricing is tailored to your business size, call volume, and integrations. Request a quote for a plan built around how you work.",
};

const FACTORS = [
  { icon: Building2, title: "Business Size", desc: "From a single location to a multi-site operation." },
  { icon: PhoneCall, title: "Monthly Calls", desc: "Pricing scales with how many calls VoicePilot handles." },
  { icon: Puzzle, title: "Integrations", desc: "CRM, calendar, and spreadsheet connections you need." },
  { icon: CalendarCheck, title: "Appointment Booking", desc: "Simple scheduling or complex multi-calendar booking." },
  { icon: Languages, title: "Languages", desc: "Support for English and additional languages." },
  { icon: Workflow, title: "Custom Workflows", desc: "Call transfers, escalation rules, and unique processes." },
];

export default function PricingPage() {
  return (
    <section className="relative overflow-hidden bg-radial-glow py-20">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_5%,transparent_70%)]" />
      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Pricing</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Pricing built around your business.
          </h1>
          <p className="mt-5 text-lg text-ink-soft">
            No two businesses answer the phone the same way — so we don&rsquo;t
            believe in one-size-fits-all pricing. Your plan is shaped around
            how your business actually runs.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-14 max-w-3xl">
          <div className="rounded-3xl border border-line bg-white p-10 text-center shadow-xl shadow-ink/5 sm:p-14">
            <p className="font-mono-tag text-xs uppercase tracking-[0.18em] text-signal">
              Your Plan
            </p>
            <p className="mt-3 font-display text-4xl font-extrabold text-ink sm:text-5xl">
              Custom Pricing
            </p>
            <p className="mx-auto mt-4 max-w-md text-ink-soft">
              We&rsquo;ll review your call volume and requirements, then
              recommend a plan — no guesswork, no overpaying for features you
              don&rsquo;t need.
            </p>
            <div className="mt-8">
              <Button href="/request-demo" variant="primary" size="lg">
                Request a Quote
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18} className="mx-auto mt-20 max-w-4xl">
          <h2 className="text-center font-display text-2xl font-bold text-ink">
            What shapes your price
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FACTORS.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-line bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist text-signal">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-sm font-bold text-ink">{f.title}</h3>
                <p className="mt-1.5 text-sm text-ink-faint">{f.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.22} className="mx-auto mt-20 max-w-2xl text-center">
          <p className="text-ink-soft">
            Not sure what you need yet?{" "}
            <a href="/demo" className="font-semibold text-signal hover:underline">
              Try the live demo
            </a>{" "}
            or request a quote and we&rsquo;ll walk you through your options.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
