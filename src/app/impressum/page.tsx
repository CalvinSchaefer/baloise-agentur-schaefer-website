import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Impressum",
};

export default function Impressum() {
  return (
    <section className="bg-white pt-[120px] pb-24 md:pt-[160px]">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-[10px] tracking-[0.18em] uppercase text-warm mb-6 font-medium">
          Rechtliches
        </p>
        <h1 className="font-heading text-4xl font-medium text-ink mb-12">
          Impressum
        </h1>

        <div className="space-y-8 text-muted leading-relaxed text-sm">
          <div>
            <h2 className="font-heading text-base font-medium text-ink mb-3">
              Angaben gemäß § 5 TMG
            </h2>
            <p>
              Baloise Versicherungsagentur Schäfer<br />
              Musterstraße 1<br />
              12345 Musterstadt<br />
              Deutschland
            </p>
          </div>

          <div>
            <h2 className="font-heading text-base font-medium text-ink mb-3">
              Kontakt
            </h2>
            <p>
              Telefon: +49 (0) 123 456 789<br />
              E-Mail: kontakt@schaefer-baloise.de
            </p>
          </div>

          <div>
            <h2 className="font-heading text-base font-medium text-ink mb-3">
              Aufsichtsbehörde
            </h2>
            <p>
              Zugelassen durch die Baloise Versicherungs AG, Basel.<br />
              Eintrag im Vermittlerregister: [Registernummer eintragen]
            </p>
          </div>

          <div className="pt-4 border-t border-line">
            <p className="text-xs text-muted/60">
              Dieses Impressum ist ein Platzhalter. Bitte ersetzen Sie alle Angaben
              durch die korrekten rechtlichen Informationen Ihrer Agentur.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
