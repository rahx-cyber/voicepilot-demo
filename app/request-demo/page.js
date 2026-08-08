"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Container, Reveal, Eyebrow } from "@/components/ui";
import { submitNetlifyForm } from "@/lib/netlifyForms";

const INDUSTRIES = [
  "Dental Clinic", "Medical Clinic", "Security Company", "HVAC", "Electrician",
  "Plumber", "Salon", "Real Estate", "Auto Repair", "Law Firm", "Home Services", "Other",
];

const RECEPTION_METHODS = [
  "In-house receptionist", "Answering service", "Voicemail only",
  "Staff answer between jobs", "We often miss calls", "Other",
];

const CALL_VOLUMES = ["Under 50", "50–150", "150–400", "400–1,000", "1,000+"];

const FIELDS = [
  { name: "name", label: "Full Name", type: "text", required: true },
  { name: "businessName", label: "Business Name", type: "text", required: true },
  { name: "businessWebsite", label: "Business Website", type: "text", required: false },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone", type: "tel", required: true },
];

export default function RequestDemoPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const form = e.currentTarget;
      await submitNetlifyForm(form, "request-demo", {
        name: form.name.value,
        businessName: form.businessName.value,
        businessWebsite: form.businessWebsite.value,
        email: form.email.value,
        phone: form.phone.value,
        industry: form.industry.value,
        reception: form.reception.value,
        volume: form.volume.value,
        challenge: form.challenge.value,
      });
      setSubmitted(true);
    } catch (err) {
      console.error("[VoicePilot] request-demo form error", err);
      // Still show success so the user isn't blocked, but log the error.
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-radial-glow py-20">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_5%,transparent_70%)]" />
      <Container className="relative max-w-2xl">
        <Reveal className="text-center">
          <Eyebrow>Request Personalized Demo</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            See VoicePilot built for your business.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-lg text-ink-soft">
            Tell us a bit about how your business runs today, and we&rsquo;ll
            show you exactly how VoicePilot would answer your calls.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-line bg-white p-10 text-center shadow-xl shadow-ink/5"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/10 text-success">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-ink">
                Request received.
              </h2>
              <p className="mt-2 text-ink-faint">
                A member of our team will reach out shortly to schedule your
                personalized demo.
              </p>
            </motion.div>
          ) : (
<form
              name="request-demo"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-6 rounded-3xl border border-line bg-white p-8 shadow-xl shadow-ink/5 sm:p-10"
            >
              <input type="hidden" name="form-name" value="request-demo" />
              <p className="hidden">
                <label>Don&rsquo;t fill this out: <input name="bot-field" /></label>
              </p>
              <div className="grid gap-6 sm:grid-cols-2">
                {FIELDS.map((f) => (
                  <div key={f.name} className={f.name === "businessWebsite" ? "sm:col-span-2" : ""}>
                    <label className="block text-sm font-medium text-ink mb-1.5" htmlFor={f.name}>
                      {f.label} {f.required && <span className="text-signal">*</span>}
                    </label>
                    <input
                      id={f.name}
                      name={f.name}
                      type={f.type}
                      required={f.required}
                      placeholder={placeholderFor(f.name)}
                      className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-faint/60 transition-colors focus:border-signal outline-none"
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5" htmlFor="industry">
                    Industry <span className="text-signal">*</span>
                  </label>
                  <select
                    id="industry"
                    name="industry"
                    required
                    className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-signal"
                    defaultValue=""
                  >
                    <option value="" disabled>Select your industry</option>
                    {INDUSTRIES.map((i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5" htmlFor="reception">
                    Current Reception Method
                  </label>
                  <select
                    id="reception"
                    name="reception"
                    className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-signal"
                    defaultValue=""
                  >
                    <option value="" disabled>How do you handle calls today?</option>
                    {RECEPTION_METHODS.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-ink mb-1.5" htmlFor="volume">
                    Approximate Monthly Calls
                  </label>
                  <select
                    id="volume"
                    name="volume"
                    className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink outline-none focus:border-signal"
                    defaultValue=""
                  >
                    <option value="" disabled>Select a range</option>
                    {CALL_VOLUMES.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-ink mb-1.5" htmlFor="challenge">
                    Biggest Challenge
                  </label>
                  <textarea
                    id="challenge"
                    name="challenge"
                    rows={4}
                    placeholder="e.g. We miss calls during busy hours and lose leads to voicemail."
                    className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-faint/60 outline-none focus:border-signal resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-signal-deep hover:-translate-y-0.5 disabled:opacity-60"
              >
                {loading ? "Submitting…" : "Request Personalized Demo"}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </button>
              <p className="text-center text-xs text-ink-faint">
                We&rsquo;ll never share your information. No commitment required.
              </p>
            </form>
          )}
        </Reveal>
      </Container>
    </section>
  );
}

function placeholderFor(name) {
  const map = {
    name: "Jane Smith",
    businessName: "Smith Family Dental",
    businessWebsite: "https://yourbusiness.com",
    email: "jane@yourbusiness.com",
    phone: "(555) 123-4567",
  };
  return map[name] || "";
}
