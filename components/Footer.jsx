import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { Container } from "./ui";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink text-white">
      <Container className="py-16">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10">
                <PhoneCall className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-bold">VoicePilot</span>
            </Link>
<p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Your AI employee that never misses a customer. Answering calls,
              booking appointments, and capturing leads — 24 hours a day.
            </p>
          </div>

          <FooterCol
            title="Product"
            links={[
              { href: "/solutions", label: "Solutions" },
              { href: "/pricing", label: "Pricing" },
              { href: "/demo", label: "Live Demo" },
            ]}
          />
          <FooterCol
            title="Company"
            links={[
              { href: "/faq", label: "FAQ" },
              { href: "/contact", label: "Contact" },
              { href: "/request-demo", label: "Request a Demo" },
            ]}
          />
          <FooterCol
            title="Legal"
            links={[
              { href: "/privacy", label: "Privacy Policy" },
              { href: "/terms", label: "Terms of Service" },
            ]}
          />
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
<p className="text-xs text-white/50">
            © {new Date().getFullYear()} VoicePilot. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-white/40">
        {title}
      </p>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
