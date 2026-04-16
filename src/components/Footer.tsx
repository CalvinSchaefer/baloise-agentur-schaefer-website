import Link from "next/link";

const navLinks = [
  { href: "/", label: "Startseite" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/kontakt", label: "Kontakt" },
];

const legalLinks = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white/60">
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Marke */}
          <div>
            <p className="font-heading text-xl font-medium text-white mb-1 tracking-tight">
              Schäfer
            </p>
            <p className="text-[10px] tracking-[0.18em] uppercase text-warm mb-6">
              Baloise Versicherungsagentur
            </p>
            <p className="text-sm leading-relaxed max-w-xs">
              Persönliche Versicherungsberatung in dritter Generation — für Privatkunden,
              Familien und Unternehmen.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] tracking-[0.18em] uppercase text-white/30 mb-6">
              Navigation
            </p>
            <ul className="space-y-3">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm hover:text-white transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontakt */}
          <div>
            <p className="text-[10px] tracking-[0.18em] uppercase text-white/30 mb-6">
              Kontakt
            </p>
            <div className="space-y-2 text-sm">
              <p>+49 (0) 123 456 789</p>
              <p>kontakt@schaefer-baloise.de</p>
              <p className="mt-4 text-xs text-white/30">Mo – Fr, 9 – 18 Uhr</p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
          <p>© {year} Baloise Versicherungsagentur Schäfer. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6">
            {legalLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="hover:text-white transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
