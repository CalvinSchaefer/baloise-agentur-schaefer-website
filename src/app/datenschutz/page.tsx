import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Datenschutz",
};

export default function Datenschutz() {
  return (
    <section className="bg-white pt-[120px] pb-24 md:pt-[160px]">
      <div className="max-w-3xl mx-auto px-6">
        <p className="text-[10px] tracking-[0.18em] uppercase text-warm mb-6 font-medium">
          Rechtliches
        </p>
        <h1 className="font-heading text-4xl font-medium text-ink mb-12">
          Datenschutzerklärung
        </h1>

        <div className="space-y-8 text-muted leading-relaxed text-sm">
          <div>
            <h2 className="font-heading text-base font-medium text-ink mb-3">
              Verantwortlicher
            </h2>
            <p>
              Baloise Versicherungsagentur Schäfer<br />
              Musterstraße 1, 12345 Musterstadt<br />
              kontakt@schaefer-baloise.de
            </p>
          </div>

          <div>
            <h2 className="font-heading text-base font-medium text-ink mb-3">
              Erhebung und Verarbeitung personenbezogener Daten
            </h2>
            <p>
              Wenn Sie unser Kontaktformular nutzen, werden die von Ihnen
              eingegebenen Daten (Name, E-Mail-Adresse, Nachricht) ausschließlich
              zur Bearbeitung Ihrer Anfrage verwendet und nicht an Dritte
              weitergegeben.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-base font-medium text-ink mb-3">
              Ihre Rechte
            </h2>
            <p>
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung und
              Einschränkung der Verarbeitung Ihrer gespeicherten Daten sowie das
              Recht auf Datenübertragbarkeit. Bitte wenden Sie sich dafür an die
              oben genannte Kontaktadresse.
            </p>
          </div>

          <div className="pt-4 border-t border-line">
            <p className="text-xs text-muted/60">
              Diese Datenschutzerklärung ist ein Platzhalter. Bitte lassen Sie eine
              rechtssichere Datenschutzerklärung durch einen Fachanwalt oder einen
              Datenschutzgenerator erstellen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
