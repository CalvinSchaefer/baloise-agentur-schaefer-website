import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Leistungen",
  description:
    "Persönliche Versicherungsberatung für Privatkunden, Familien und Unternehmen — von privater Absicherung bis zur betrieblichen Versicherung.",
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] tracking-[0.18em] uppercase text-warm mb-6 font-medium">
      {children}
    </p>
  );
}

const privateServices = [
  {
    title: "Private Haftpflicht",
    body: "Die wichtigste Versicherung überhaupt — und die, die die meisten Menschen falsch oder gar nicht abgeschlossen haben. Wir prüfen, was Sie wirklich absichert.",
  },
  {
    title: "Hausrat & Wohngebäude",
    body: "Ihre vier Wände und alles darin. Wir schauen genau hin, damit im Schadensfall keine unangenehmen Lücken auftauchen.",
  },
  {
    title: "Unfall",
    body: "Wenn ein Unfall das Leben verändert, zählt jedes Detail im Vertrag. Wir erklären Ihnen, worauf es wirklich ankommt.",
  },
  {
    title: "Fahrzeuge & Mobilität",
    body: "Kfz-Versicherung ohne Standardformeln. Wir finden den Schutz, der zu Ihrem Fahrzeug und Ihrer Nutzung passt.",
  },
  {
    title: "Rechtsschutz",
    body: "Wenn es auf Ihr Recht ankommt, sollen Kosten kein Hindernis sein. Rechtsschutz für Privat, Beruf und Verkehr.",
  },
  {
    title: "Kranken- & Pflegevorsorge",
    body: "Was die gesetzliche Krankenkasse nicht abdeckt, können wir sinnvoll ergänzen — ohne teure Produkte, die Sie nicht brauchen.",
  },
];

const familyServices = [
  {
    title: "Risikolebensversicherung",
    body: "Für alle, die für andere verantwortlich sind. Saubere Absicherung für den Fall, der nicht eintreten soll — aber abgesichert sein muss.",
  },
  {
    title: "Berufsunfähigkeit",
    body: "Ihre Arbeitskraft ist Ihr wichtigstes Kapital. Eine Berufsunfähigkeitsversicherung, die hält, was sie verspricht.",
  },
  {
    title: "Familie & Eigenheim",
    body: "Wenn Sie ein Haus kaufen, eine Familie gründen oder beides: Wir denken mit Ihnen durch, was jetzt abgesichert sein muss.",
  },
  {
    title: "Vorsorge & Rente",
    body: "Damit Ihr zukünftiges Ich gut versorgt ist. Wir zeigen Ihnen, was sinnvoll ist — und was nur gut klingt.",
  },
];

const businessServices = [
  {
    title: "Betriebshaftpflicht",
    body: "Schutz gegen Schadensersatzansprüche aus dem Geschäftsbetrieb — für Einzelunternehmer, Freiberufler und GmbHs.",
  },
  {
    title: "Betriebsinhalts- & Gebäudeversicherung",
    body: "Ihr Inventar, Ihre Ausstattung, Ihre Räume. Wir sorgen dafür, dass Ihr Betrieb nach einem Schaden weiterläuft.",
  },
  {
    title: "Betriebliche Altersvorsorge",
    body: "Mitarbeiterbindung und Steuervorteile verbinden — mit einer bAV, die wirklich zu Ihrem Unternehmen passt.",
  },
  {
    title: "Cyber & D&O",
    body: "Für Unternehmen, die digitale Risiken und Managerhaftung ernst nehmen. Wir beraten branchenspezifisch.",
  },
];

export default function Leistungen() {
  return (
    <>
      {/* Hero */}
      <section className="bg-sand pt-[120px] pb-20 md:pt-[160px] md:pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Leistungsbereiche</SectionLabel>
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-ink leading-[1.1] max-w-2xl mb-8">
            Was wir abdecken.
          </h1>
          <p className="text-muted leading-relaxed max-w-2xl text-base md:text-lg">
            Kein Produktkatalog. Eine Übersicht der Bereiche, in denen wir beraten
            — mit dem Anspruch, dass Sie am Ende wirklich verstehen, was Sie
            abgesichert haben.
          </p>
        </div>
      </section>

      {/* Für Privatkunden */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Für Privatkunden</SectionLabel>
          <h2 className="font-heading text-3xl md:text-4xl font-medium text-ink mb-16 leading-snug">
            Persönliche Absicherung.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border-l border-t border-line">
            {privateServices.map(({ title, body }) => (
              <div
                key={title}
                className="border-r border-b border-line p-8 hover:bg-sand transition-colors duration-200 group"
              >
                <h3 className="font-heading text-lg font-medium text-ink mb-3 group-hover:text-warm transition-colors duration-200">
                  {title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Für Familien */}
      <section className="bg-sand py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Für Familien & Vorsorge</SectionLabel>
          <h2 className="font-heading text-3xl md:text-4xl font-medium text-ink mb-16 leading-snug">
            Absicherung für das, was zählt.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 border-l border-t border-line">
            {familyServices.map(({ title, body }) => (
              <div
                key={title}
                className="border-r border-b border-line p-8 hover:bg-white transition-colors duration-200 group"
              >
                <h3 className="font-heading text-lg font-medium text-ink mb-3 group-hover:text-warm transition-colors duration-200">
                  {title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Für Unternehmen */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Für Unternehmen & Selbstständige</SectionLabel>
          <h2 className="font-heading text-3xl md:text-4xl font-medium text-ink mb-6 leading-snug">
            Betriebliche Absicherung.
          </h2>
          <p className="text-muted leading-relaxed max-w-2xl mb-16 text-sm">
            Wir arbeiten mit kleinen und mittelständischen Unternehmen — und kennen
            die typischen Lücken, die entstehen, wenn Versicherungsschutz nicht
            regelmäßig geprüft wird.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 border-l border-t border-line">
            {businessServices.map(({ title, body }) => (
              <div
                key={title}
                className="border-r border-b border-line p-8 hover:bg-sand transition-colors duration-200 group"
              >
                <h3 className="font-heading text-lg font-medium text-ink mb-3 group-hover:text-warm transition-colors duration-200">
                  {title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hinweis */}
      <section className="bg-sand py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="border-l-2 border-warm pl-8 max-w-2xl">
            <p className="text-muted leading-relaxed text-sm">
              <strong className="text-ink font-medium">Kein vollständiger Katalog.</strong>{" "}
              Diese Übersicht zeigt unsere Schwerpunkte. Wenn Sie eine spezifische
              Frage haben, die hier nicht auftaucht: Rufen Sie uns an. Wir beraten
              auch zu Bereichen, die nicht aufgelistet sind.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-medium text-white mb-6">
            Welche Absicherung passt zu Ihrer Situation?
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mb-10 leading-relaxed">
            Das finden wir gemeinsam heraus — in einem Gespräch, das kein
            Verkaufsgespräch ist.
          </p>
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white text-sm font-medium tracking-wide hover:border-white hover:bg-white/10 transition-all duration-200"
          >
            Gespräch anfragen
          </Link>
        </div>
      </section>
    </>
  );
}
