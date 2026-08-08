"use client";

import { motion } from "framer-motion";
import { PhoneCall, Bot, ListChecks, CalendarCheck2, Database, UserCheck } from "lucide-react";
import { Container, Reveal, Eyebrow } from "../ui";

const STEPS = [
  { icon: PhoneCall, title: "Customer Calls", desc: "A customer calls your business number, any time of day." },
  { icon: Bot, title: "VoicePilot Answers", desc: "Your AI receptionist picks up instantly and greets them by name." },
  { icon: ListChecks, title: "Lead Qualification", desc: "It asks the right questions to understand what they need." },
  { icon: CalendarCheck2, title: "Appointment Booking", desc: "It checks availability and books the appointment on the spot." },
  { icon: Database, title: "CRM Update", desc: "Details are logged automatically into your CRM or spreadsheet." },
  { icon: UserCheck, title: "You Get Notified", desc: "You receive an instant summary — no note-taking required." },
];

export default function HowItWorks() {
  return (
    <section className="bg-ink py-24 text-white">
      <Container>
        <Reveal className="max-w-xl">
          <Eyebrow>How It Works</Eyebrow>
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            From ringing phone to booked appointment — in one call.
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-white/10 lg:left-1/2 lg:block" />

          <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-14">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="relative flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:bg-white/[0.08]">
                  <div className="flex flex-col items-center">
                    <span className="font-mono-tag flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-accent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <s.icon className="h-4 w-4 text-accent" />
                      <h3 className="font-display text-base font-bold">{s.title}</h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-white/60">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-3 font-mono-tag text-xs text-white/40"
        >
          <span>Customer</span>
          <span className="text-accent">→</span>
          <span>VoicePilot</span>
          <span className="text-accent">→</span>
          <span>Lead Qualification</span>
          <span className="text-accent">→</span>
          <span>Appointment Booking</span>
          <span className="text-accent">→</span>
          <span>CRM</span>
          <span className="text-accent">→</span>
          <span>Business Owner</span>
        </motion.div>
      </Container>
    </section>
  );
}
