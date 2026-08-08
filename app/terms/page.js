import { Container, Reveal, Eyebrow } from "@/components/ui";
import { Contact } from "lucide-react";

export const metadata = {
  title: "Terms of Service",
  description: "The terms that govern use of VoicePilot's services.",
};

export default function TermsPage() {
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <Reveal>
          <Eyebrow>Legal</Eyebrow>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink">
            Terms of Service
          </h1>
          <p className="mt-3 text-sm text-ink-faint">Last updated: August 2026</p>

          <div className="prose prose-slate mt-10 max-w-none text-ink-soft [&_h2]:font-display [&_h2]:text-ink [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3 [&_p]:leading-relaxed">
            <h2>Overview</h2>
            <p>
              VoicePilot provides AI-powered receptionist and business communication services designed to help businesses answer customer inquiries, capture leads, schedule appointments, and automate routine communication.
              The information and features displayed on this website may represent a demonstration version of the VoicePilot service and may change before commercial launch.

            </p>
            <h2>Use of Service</h2>
            <p>
              Customers may use VoicePilot only for lawful business purposes and in accordance with applicable laws and regulations.
              Customers are responsible for providing accurate business information and ensuring that their use of the service is appropriate for their customers and industry.
            </p>
            <h2>Changes to This Policy</h2>
            <p>
             This terms of service may be updated as VoicePilot develops its products, services, and data practices.
              The latest version will be published on this page.
            </p>
            <h2>Contact</h2>
<p>Questions about these terms can be sent to the{" "}
              <a
                href="/contact"
                className="text-blue-600 underline"
              >
                Contact page
              </a>.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
