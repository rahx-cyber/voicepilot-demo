"use client";

import {
  Headset,
  Target,
  CalendarClock,
  PhoneForwarded,
  CalendarDays,
  Sheet,
  Link2,
  Mail,
  FileBarChart,
  LineChart,
  MessagesSquare,
} from "lucide-react";
import { Container, Reveal, Eyebrow } from "../ui";

const FEATURES = [
  { icon: Headset, title: "24/7 AI Receptionist", desc: "Answers every call around the clock, without holding music." },
  { icon: Target, title: "Lead Capture", desc: "Identifies genuine leads and gathers the details your team needs." },
  { icon: CalendarClock, title: "Appointment Booking", desc: "Books directly into your calendar in real time, no double-bookings." },
  { icon: PhoneForwarded, title: "Call Transfer", desc: "Sends urgent calls straight to a live team member when needed." },
  { icon: CalendarDays, title: "Google Calendar", desc: "Syncs bookings with the calendar your team already checks." },
  { icon: Sheet, title: "Google Sheets", desc: "Logs every call and lead into a live, shareable spreadsheet." },
  { icon: Link2, title: "CRM Integration", desc: "Connects to the CRM you already use — no manual entry." },
  { icon: Mail, title: "Email Notifications", desc: "Sends a summary the moment a call or booking comes in." },
  { icon: FileBarChart, title: "Daily Reports", desc: "A clear daily digest of calls, bookings, and missed-lead recovery." },
  { icon: LineChart, title: "Customer Analytics", desc: "Understand call trends, peak hours, and conversion over time." },
  { icon: MessagesSquare, title: "Conversation Summaries", desc: "Readable summaries of every call, without listening to recordings." },
];

export default function Features() {
  return (
    <section className="py-24 bg-mist/50">
      <Container>
        <Reveal className="max-w-xl">
          <Eyebrow>What&rsquo;s Included</Eyebrow>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            One AI receptionist, fully equipped.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 6) * 0.06}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-signal/10 text-signal">
                  <f.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-ink">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-faint">{f.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
