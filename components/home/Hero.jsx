"use client";

import { motion } from "framer-motion";
import { PhoneIncoming, CalendarCheck2, Radio } from "lucide-react";
import { Container, Button, Eyebrow } from "../ui";

const TRANSCRIPT = [
  { from: "caller", text: "Hi, do you have any openings this week?" },
  { from: "ai", text: "Yes — I have Tuesday at 2:00 PM or Thursday at 10:00 AM." },
  { from: "caller", text: "Thursday works great." },
  { from: "ai", text: "You're booked for Thursday at 10:00 AM. Confirmation sent!" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-radial-glow">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_10%,transparent_75%)]" />

      <Container className="relative grid gap-16 py-20 lg:grid-cols-2 lg:py-28 lg:items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Eyebrow>AI Receptionist for Growing Businesses</Eyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl"
          >
            Never Miss Another <span className="text-signal">Customer Call.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft"
          >
            VoicePilot answers every call, qualifies your leads, books
            appointments, and works 24/7 — so your business never loses
            another customer to a missed phone call.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button href="/demo" variant="primary" size="lg">
              <Radio className="h-4 w-4" />
              Try the Live Demo
            </Button>
            <Button href="/request-demo" variant="outline" size="lg">
              Request Personalized Demo
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 font-mono-tag text-xs text-ink-faint"
          >
            No setup fees to explore · Custom pricing for your business
          </motion.p>
        </div>

        {/* Signature element: live call happening in real time */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md animate-float-y"
        >
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-signal/20 via-accent/10 to-transparent blur-2xl" />

          <div className="relative rounded-3xl border border-line bg-white/95 shadow-2xl shadow-ink/10 glass overflow-hidden">
            <div className="flex items-center justify-between border-b border-line bg-mist/60 px-5 py-3.5">
              <div className="flex items-center gap-2">
                <PhoneIncoming className="h-4 w-4 text-signal" />
                <span className="text-sm font-semibold text-ink">Incoming Call</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
                </span>
                <span className="font-mono-tag text-[11px] font-medium text-success">
                  LIVE
                </span>
              </div>
            </div>

            {/* Waveform */}
            <div className="flex h-12 items-center justify-center gap-1 border-b border-line bg-white px-5">
              {Array.from({ length: 28 }).map((_, i) => (
                <span
                  key={i}
                  className="w-1 rounded-full bg-signal/70 animate-wave-bar"
                  style={{
                    height: `${18 + ((i * 37) % 22)}px`,
                    animationDelay: `${(i % 7) * 0.09}s`,
                  }}
                />
              ))}
            </div>

            <div className="space-y-3 px-5 py-5">
              {TRANSCRIPT.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: line.from === "ai" ? 12 : -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.9 + i * 0.55 }}
                  className={`flex ${line.from === "ai" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-snug ${
                      line.from === "ai"
                        ? "bg-ink text-white rounded-br-sm"
                        : "bg-mist text-ink-soft rounded-bl-sm"
                    }`}
                  >
                    {line.text}
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 3.3 }}
                className="mt-2 flex items-center gap-2 rounded-xl bg-success/10 px-3.5 py-2.5 text-success"
              >
                <CalendarCheck2 className="h-4 w-4 shrink-0" />
                <span className="text-xs font-semibold">
                  Appointment booked · Answered in 1 ring
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
