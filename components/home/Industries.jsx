"use client";

import {
  Stethoscope,
  Shield,
  Wrench,
  Zap,
  Droplet,
  Scissors,
  Home,
  Car,
  Scale,
} from "lucide-react";
import { Container, Reveal, Eyebrow } from "../ui";

export const INDUSTRIES = [
  { icon: Stethoscope, name: "Dental Clinics", desc: "Fill the chair, not the voicemail box." },
  { icon: Stethoscope, name: "Medical Clinics", desc: "Route patients and manage appointment volume." },
  { icon: Shield, name: "Security Companies", desc: "Handle quote requests and urgent calls instantly." },
  { icon: Zap, name: "HVAC", desc: "Capture emergency calls before they hang up." },
  { icon: Wrench, name: "Electricians", desc: "Book jobs without stepping off the ladder." },
  { icon: Droplet, name: "Plumbers", desc: "Answer every call — even mid-job." },
  { icon: Scissors, name: "Salons", desc: "Fill your chair schedule automatically." },
  { icon: Home, name: "Real Estate", desc: "Qualify buyers and schedule showings 24/7." },
  { icon: Car, name: "Auto Repair", desc: "Book service slots while your bay stays busy." },
  { icon: Scale, name: "Law Firms", desc: "Never miss a new client inquiry again." },
];

export default function Industries() {
  return (
    <section className="py-24">
      <Container>
        <Reveal className="max-w-xl">
          <Eyebrow>Built for Home &amp; Professional Services</Eyebrow>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            One AI receptionist. Every industry that runs on the phone.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.name} delay={(i % 5) * 0.05}>
              <div className="group relative overflow-hidden rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-signal/30 hover:shadow-lg">
                <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-signal/5 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-mist text-signal">
                  <ind.icon className="h-5 w-5" />
                </div>
                <h3 className="relative mt-4 font-display text-sm font-bold text-ink">
                  {ind.name}
                </h3>
                <p className="relative mt-1.5 text-xs leading-relaxed text-ink-faint">
                  {ind.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
