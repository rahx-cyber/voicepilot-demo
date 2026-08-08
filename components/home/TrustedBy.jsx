import { Container } from "../ui";

const LOGOS = [
  "Northgate Dental",
  "Summit Medical Group",
  "Blue Line Security",
  "Coastal HVAC",
  "Harper & Reed Law",
  "Bright Salon Co.",
];

export default function TrustedBy() {
  return (
    <section className="border-y border-line bg-mist/60 py-10">
      <Container>
        <p className="text-center font-mono-tag text-[11px] uppercase tracking-[0.18em] text-ink-faint">
          Trusted by service businesses across the US, Canada &amp; UK
        </p>
        <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {LOGOS.map((name) => (
            <div
              key={name}
              className="flex h-10 items-center justify-center text-center font-display text-sm font-bold text-ink/35"
            >
              {name}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
