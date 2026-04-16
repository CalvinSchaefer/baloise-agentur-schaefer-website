import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Sprechen Sie mit uns — kein Verkaufsgespräch, kein Druck. Wir hören zu und beraten ehrlich.",
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] tracking-[0.18em] uppercase text-warm mb-6 font-medium">
      {children}
    </p>
  );
}

export default function Kontakt() {
  return (
    <>
      {/* Hero */}
      <section className="bg-sand pt-[120px] pb-20 md:pt-[160px] md:pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Kontakt</SectionLabel>
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-ink leading-[1.1] max-w-2xl mb-6">
            Gespräch anfragen.
          </h1>
          <p className="text-muted leading-relaxed max-w-xl text-base md:text-lg">
            Kein Verkaufsgespräch. Kein Druck. Wir hören zu — und sagen Ihnen
            ehrlich, ob und wie wir helfen können.
          </p>
        </div>
      </section>

      {/* Hauptbereich */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            {/* Kontaktinfo */}
            <div>
              <h2 className="font-heading text-2xl font-medium text-ink mb-10">
                Erreichen Sie uns.
              </h2>

              <div className="space-y-8 mb-16">
                {[
                  {
                    label: "Telefon",
                    value: "+49 (0) 123 456 789",
                    note: "Wir nehmen ab — oder rufen zurück.",
                  },
                  {
                    label: "E-Mail",
                    value: "kontakt@schaefer-baloise.de",
                    note: "Antwort innerhalb eines Werktags.",
                  },
                  {
                    label: "Erreichbarkeit",
                    value: "Mo – Fr, 9 – 18 Uhr",
                    note: null,
                  },
                ].map(({ label, value, note }) => (
                  <div key={label}>
                    <p className="text-[10px] tracking-[0.18em] uppercase text-muted mb-1.5">
                      {label}
                    </p>
                    <p className="text-ink font-medium">{value}</p>
                    {note && (
                      <p className="text-muted text-xs mt-1">{note}</p>
                    )}
                  </div>
                ))}
              </div>

              {/* Hinweis */}
              <div className="border-t border-line pt-10">
                <p className="font-heading text-lg font-medium text-ink mb-3">
                  Was passiert nach Ihrer Anfrage?
                </p>
                <ol className="space-y-3">
                  {[
                    "Wir melden uns innerhalb eines Werktags.",
                    "Wir vereinbaren ein kurzes Erstgespräch — telefonisch oder persönlich.",
                    "Sie entscheiden, ob und wie wir weiterarbeiten.",
                  ].map((step, i) => (
                    <li key={i} className="flex gap-4 text-sm text-muted leading-relaxed">
                      <span className="font-heading text-warm shrink-0">{i + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Formular */}
            <div>
              <h2 className="font-heading text-2xl font-medium text-ink mb-10">
                Schreiben Sie uns.
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
