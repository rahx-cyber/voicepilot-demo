"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Container, Reveal, Eyebrow } from "@/components/ui";
import { submitNetlifyForm } from "@/lib/netlifyForms";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    try {
const form = e.currentTarget;
      await submitNetlifyForm(form, "contact");
      setSubmitted(true);
    } catch (err) {
      console.error("[VoicePilot] contact form error", err);
      setErrorMsg(
        "We couldn't send your message. Please try again in a moment."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-radial-glow py-20">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_5%,transparent_70%)]" />
      <Container className="relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Contact</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Let&rsquo;s talk.
          </h1>
          <p className="mt-5 text-lg text-ink-soft">
            Have a question before requesting a demo? Reach out — we&rsquo;re
            happy to help.
          </p>
        </Reveal>

<div className="mt-16">
          <Reveal>
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-line bg-white p-10 text-center shadow-xl shadow-ink/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10 text-success">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-ink">
                  Message sent.
                </h2>
                <p className="mt-2 text-ink-faint">We&rsquo;ll get back to you shortly.</p>
              </div>
            ) : (
<form
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="space-y-5 rounded-3xl border border-line bg-white p-8 shadow-xl shadow-ink/5"
              >
<input type="hidden" name="form-name" value="contact" />
                <input
                  type="hidden"
                  name="bot-field"
                  id="c-bot-field"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink" htmlFor="c-name">
                    Name
                  </label>
<input
                    id="c-name"
                    name="name"
                    required
                    className="w-full rounded-xl border border-line px-4 py-3 text-sm outline-none focus:border-signal"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink" htmlFor="c-email">
                    Email
                  </label>
<input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-line px-4 py-3 text-sm outline-none focus:border-signal"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink" htmlFor="c-message">
                    Message
                  </label>
<textarea
                    id="c-message"
                    name="message"
                    required
                    rows={5}
                    className="w-full resize-none rounded-xl border border-line px-4 py-3 text-sm outline-none focus:border-signal"
                    placeholder="How can we help?"
                  />
                </div>
{errorMsg && (
                  <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {errorMsg}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-signal-deep disabled:opacity-60"
                >
                  {loading ? "Sending…" : "Send Message"}
                </button>
              </form>
)}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
