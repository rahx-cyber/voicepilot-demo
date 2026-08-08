import { Container, Reveal, Eyebrow } from "@/components/ui";

export const metadata = {
  title: "Privacy Policy",
  description: "How VoicePilot collects, uses, and protects your information.",
};

export default function PrivacyPage() {
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <Reveal>
          <Eyebrow>Legal</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-ink-faint">Last updated: August 2026</p>

          <div className="prose prose-slate mt-10 max-w-none text-ink-soft [&_h2]:font-display [&_h2]:text-ink [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3 [&_p]:leading-relaxed">
            <h2>Overview</h2>
            <p>
              VoicePilot respects the privacy of businesses, customers, callers, and website visitors.
              This policy explains, at a high level, the types of information that VoicePilot may collect and how that
            </p>
            <h2>Information We Collect</h2>
            <p>
              Depending on how the service is configured, VoicePilot may collect information such as: <br />

                    • Name<br />
                    • Email address<br />
                    • Phone number<br />
                    • Business name<br />
                    • Business website<br />
                    • Business address<br />
                    • Appointment information<br />
                    • Customer inquiries<br />
                    • Call information<br />
                    • Voice conversations<br />
                    • Call transcripts<br />
                    • Conversation summaries<br />
                    • Information submitted through website forms<br />
                    • Technical information relating to website usage<br />
                                </p>
            <h2>How We Use Information</h2>
            <p>
              Information may be used to:<br />

                  • Provide and operate VoicePilot services.<br />
                  • Respond to customer inquiries.<br />
                  • Capture and manage leads.<br />
                  • Schedule appointments.<br />
                  • Provide conversation summaries.<br />
                  • Improve service performance.<br />
                  • Provide customer support.<br />
                  • Maintain security.<br />
                  • Communicate with customers about the service.<br />
            </p>
            <h2>Contact</h2>
<p>
              Questions about these terms can be sent to the{" "}
              <a href="/contact" className="text-blue-600 underline">
                Contact page
              </a>.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
