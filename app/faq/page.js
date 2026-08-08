import { Container, Reveal, Eyebrow, Button } from "@/components/ui";
import FaqAccordion from "@/components/FaqAccordion";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about VoicePilot's AI receptionist — setup, features, integrations, security, and pricing.",
};

const GETTING_STARTED = [
  { q: "How long does setup take?", a: "Most businesses are live within a few days. We review your services, call flow, and booking needs, then configure VoicePilot to match how your business actually operates." },
  { q: "Do I need any technical knowledge to get started?", a: "No. We handle the setup and configuration for you. You just tell us how your business runs, and we take care of the rest." },
  { q: "Can I request a personalized demo?", a: "Yes — visit our Request Demo page and tell us about your business. We'll show you exactly how VoicePilot would handle your calls." },
  { q: "Can I try VoicePilot before committing?", a: "Yes, our live demo lets you speak with a sample AI receptionist right on our website so you can hear how it sounds and responds." },
  { q: "Can I keep my existing phone number?", a: "Yes. VoicePilot is set up to work with your existing business phone number — you don't need to change how customers reach you." },
];

const CAPABILITIES = [
  { q: "Can it transfer calls to a real person?", a: "Yes. VoicePilot can transfer urgent or complex calls directly to a staff member based on rules you set." },
  { q: "Can it schedule appointments?", a: "Yes. VoicePilot checks your calendar in real time and books, reschedules, or cancels appointments during the call." },
  { q: "Can customers speak naturally, or do they need specific commands?", a: "Customers speak completely naturally, just like talking to a person. There are no special commands or menus to navigate." },
  { q: "Can it answer questions about my business?", a: "Yes. VoicePilot is configured with your services, pricing structure, hours, and common questions so it can answer accurately." },
  { q: "Can I customize how it responds?", a: "Yes. Every response, tone, and workflow is customized to match your business and how you want customers treated." },
  { q: "Can it work after business hours?", a: "Yes. One of VoicePilot's core strengths is answering calls 24 hours a day, including evenings, weekends, and holidays." },
  { q: "Can it handle multiple calls at the same time?", a: "Yes. Unlike a single receptionist, VoicePilot can answer multiple calls simultaneously, so no customer ever hears a busy signal." },
  { q: "Can it speak more than one language?", a: "Yes, additional languages can be configured based on your customer base." },
  { q: "What happens if it doesn't know the answer to something?", a: "It will let the customer know their question will be passed along to your team, and capture their details so someone can follow up." },
  { q: "Can it handle emergency or urgent calls differently?", a: "Yes. You can set rules so urgent calls are flagged, prioritized, or transferred immediately to a live team member." },
];

const INTEGRATIONS = [
  { q: "Can it send me notifications?", a: "Yes. You'll receive instant notifications by email (and other channels you choose) whenever a call, lead, or booking comes in." },
  { q: "Can it integrate with Google Calendar?", a: "Yes. VoicePilot can check availability and book directly into Google Calendar in real time." },
  { q: "Can it integrate with Google Sheets?", a: "Yes. Call and lead details can be logged automatically into a shared spreadsheet." },
  { q: "Can it integrate with my CRM?", a: "Yes. VoicePilot connects with popular CRM platforms so lead and customer information flows in without manual entry." },
  { q: "Will I get a summary of each call?", a: "Yes. Every conversation is summarized clearly, so you can review what happened without listening to a full recording." },
  { q: "Can I see analytics on call volume and performance?", a: "Yes. Your dashboard shows call volume, booking rates, missed-call recovery, and other key metrics over time." },
  { q: "Does it work with the tools my team already uses?", a: "In most cases, yes. We review your existing tools during setup and connect VoicePilot to them wherever possible." },
];

const TRUST = [
  { q: "How secure is my data?", a: "Customer and business data is handled with strict security practices and is never sold or shared with third parties." },
  { q: "Will customers know they're speaking with an AI?", a: "VoicePilot is designed to be transparent and professional. We can configure the introduction to match your preferences and local requirements." },
  { q: "What happens to call recordings and transcripts?", a: "Recordings and transcripts are stored securely and used only to improve your service and provide you with summaries and analytics." },
  { q: "Is VoicePilot reliable during high call volume?", a: "Yes. VoicePilot is built to handle spikes in call volume without dropped calls or long hold times." },
  { q: "What if I need to make changes after launch?", a: "You can request updates to responses, workflows, or integrations at any time — VoicePilot evolves as your business does." },
];

const BUSINESS = [
  { q: "How is pricing determined?", a: "Pricing depends on your business size, monthly call volume, integrations, appointment booking needs, languages, and any custom workflows." },
  { q: "Is there a contract or can I cancel anytime?", a: "We'll walk through the terms that fit your business during your quote — reach out on the Request Demo or Contact page for specifics." },
  { q: "Which industries does VoicePilot work best for?", a: "VoicePilot is built for service-based businesses including dental and medical clinics, security companies, HVAC, electricians, plumbers, salons, real estate, auto repair, law firms, and other home services." },
  { q: "Can VoicePilot handle outbound calls, like appointment reminders?", a: "Outbound capabilities such as reminders and follow-ups can be included as part of a custom workflow — ask us during your demo." },
];

const SECTIONS = [
  { title: "Getting Started", items: GETTING_STARTED },
  { title: "What VoicePilot Can Do", items: CAPABILITIES },
  { title: "Integrations & Notifications", items: INTEGRATIONS },
  { title: "Security & Reliability", items: TRUST },
  { title: "Pricing & Business", items: BUSINESS },
];

export default function FaqPage() {
  return (
    <section className="relative overflow-hidden bg-radial-glow py-20">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_5%,transparent_70%)]" />
      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>FAQ</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Questions, answered.
          </h1>
          <p className="mt-5 text-lg text-ink-soft">
            Everything you need to know about how VoicePilot works.
          </p>
        </Reveal>

        <div className="mx-auto mt-16 max-w-3xl space-y-14">
          {SECTIONS.map((section, i) => (
            <Reveal key={section.title} delay={i * 0.05}>
              <h2 className="mb-5 font-display text-lg font-bold text-ink">
                {section.title}
              </h2>
              <FaqAccordion items={section.items} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mx-auto mt-16 max-w-2xl text-center">
          <p className="text-ink-soft">Still have questions?</p>
          <div className="mt-5">
            <Button href="/contact" variant="primary">Contact Us</Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
