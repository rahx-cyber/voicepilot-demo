import { Container, Reveal } from "../ui";
import AnimatedCounter from "../AnimatedCounter";

const STATS = [
  { value: 100, suffix: "%", label: "Calls Answered" },
  { value: 1, suffix: " ring", label: "Average Response" },
  { value: 24, suffix: "/7", label: "Availability" },
  { value: 5, suffix: " min", label: "Typical Setup Review" },
];

export default function Stats() {
  return (
    <section className="border-y border-line bg-white py-16">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <div className="text-3xl font-extrabold text-ink sm:text-4xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-ink-faint">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
