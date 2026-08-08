"use client";

import {
  PhoneMissed,
  Clock,
  CalendarCheck,
  ArrowRightLeft,
  ClipboardList,
  BellRing,
  Database,
  BarChart3,
} from "lucide-react";
import { Container, Reveal, Eyebrow } from "../ui";

const BENEFITS = [
  { icon: PhoneMissed, title: "Never Miss a Lead", desc: "Every call gets answered, even during rushes, after hours, or on holidays." },
  { icon: Clock, title: "Works 24/7", desc: "VoicePilot never sleeps, takes a lunch break, or calls in sick." },
  { icon: CalendarCheck, title: "Books Appointments", desc: "Checks your calendar and confirms bookings automatically, in real time." },
  { icon: ArrowRightLeft, title: "Transfers Calls", desc: "Routes urgent or complex calls straight to the right person on your team." },
  { icon: ClipboardList, title: "Collects Customer Details", desc: "Captures names, numbers, and job details accurately, every time." },
  { icon: BellRing, title: "Instant Notifications", desc: "Your team is alerted the moment a new lead or booking comes in." },
  { icon: Database, title: "CRM Integration", desc: "Every conversation flows straight into the tools you already use." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "See call volume, booking rates, and missed-call recovery at a glance." },
];

export default function Benefits() {
  return (
    <section className="py-24">
      <Container>
        <Reveal className="max-w-xl">
          <Eyebrow>Why Businesses Switch</Eyebrow>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Everything a great receptionist does. Nothing they can&rsquo;t keep up with.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.05}>
              <div className="group h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-signal/30 hover:shadow-xl hover:shadow-signal/10">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-signal transition-colors group-hover:bg-signal group-hover:text-white">
                  <b.icon className="h-5 w-5" strokeWidth={2} />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-ink">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-faint">
                  {b.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
