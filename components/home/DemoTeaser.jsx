"use client";

import { motion } from "framer-motion";
import { Mic, ArrowRight } from "lucide-react";
import { Container, Button, Eyebrow } from "../ui";

export default function DemoTeaser() {
  return (
    <section className="py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-ink px-8 py-16 text-center text-white sm:px-16">
          <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
          <div className="absolute inset-0 bg-grid opacity-[0.06]" />

          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/10"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/30" />
              <Mic className="relative h-7 w-7 text-accent" />
            </motion.div>

            <Eyebrow>Hear It For Yourself</Eyebrow>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Talk to a real VoicePilot AI receptionist, right now.
            </h2>
            <p className="mt-4 max-w-lg text-white/60">
              Our live demo answers as a real security &amp; communications
              company would — ask about pricing, services, or booking a
              consultation.
            </p>

            <div className="mt-8">
              <Button href="/demo" variant="accent" size="lg">
                Try the Live Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
