import { Container, Button, Reveal } from "../ui";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-24">
      <Container>
        <Reveal>
          <div className="rounded-3xl border border-line bg-gradient-to-br from-mist to-mist-2 px-8 py-16 text-center sm:px-16">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Ready to stop missing customers?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-ink-soft">
              Tell us about your business and we&rsquo;ll show you exactly how
              VoicePilot would handle your calls — tailored to your industry.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="/request-demo" variant="accent" size="lg">
                Request Personalized Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/pricing" variant="outline" size="lg">
                See Pricing
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
