import { Shield, Video, Lock, Flame, Home as HomeIcon, DollarSign, MessageCircleQuestion } from "lucide-react";
import { Container, Reveal, Eyebrow, Button } from "@/components/ui";
import CallWidget from "@/components/demo/CallWidget";

export const metadata = {
  title: "Live Demo — Talk to a VoicePilot AI Receptionist",
  description:
    "Try VoicePilot live. Speak with an AI receptionist demo built for a security and communications company, right in your browser.",
};

const CAPABILITIES = [
  { icon: DollarSign, text: "CCTV pricing" },
  { icon: MessageCircleQuestion, text: "Booking a consultation" },
  { icon: Shield, text: "Available services" },
  { icon: Lock, text: "Office security options" },
  { icon: HomeIcon, text: "Home security options" },
  { icon: Video, text: "Business solutions" },
];

const SERVICES = [
  { icon: HomeIcon, label: "Home Security" },
  { icon: Shield, label: "Commercial Security" },
  { icon: Video, label: "CCTV" },
  { icon: Video, label: "Video Surveillance" },
  { icon: Lock, label: "Access Control" },
  { icon: Flame, label: "Fire Alarm Systems" },
];

export default function DemoPage() {
  return (
    <section className="relative overflow-hidden bg-radial-glow py-20">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_5%,transparent_70%)]" />

      <Container className="relative grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:items-start">
        <div>
          <Reveal>
            <Eyebrow>Live Demo</Eyebrow>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Hear VoicePilot answer a real call.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
              This demo represents a fictional company,{" "}
              <strong className="text-ink">Global Security &amp; Communication</strong>,
              so you can experience exactly how VoicePilot sounds and behaves
              on a real customer call — before you request one built for
              your own business.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
              What this company does
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-faint">
              Global Security &amp; Communication provides security and
              surveillance solutions for homes and businesses. VoicePilot has
              been set up to answer as their receptionist would — ready to
              discuss services, pricing, and booking.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {SERVICES.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5 text-xs font-medium text-ink-soft"
                >
                  <s.icon className="h-4 w-4 shrink-0 text-signal" />
                  {s.label}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.18} className="mt-10">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-ink">
              Things you can ask
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-faint">
              Before you start, try asking about any of the following — just
              like a real customer would:
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CAPABILITIES.map((c) => (
                <li
                  key={c.text}
                  className="flex items-center gap-3 rounded-xl bg-mist px-4 py-3 text-sm text-ink-soft"
                >
                  <c.icon className="h-4 w-4 shrink-0 text-signal" />
                  {c.text}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.24} className="mt-10 rounded-2xl border border-line bg-white p-6">
            <p className="text-sm leading-relaxed text-ink-faint">
              This is a demonstration of VoicePilot&rsquo;s capabilities using
              a sample business. Want an AI receptionist trained on your own
              services, pricing, and calendar?
            </p>
            <div className="mt-4">
              <Button href="/request-demo" variant="outline">
                Request a Personalized Demo for My Business
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:sticky lg:top-28">
          <CallWidget />
        </Reveal>
      </Container>
    </section>
  );
}
