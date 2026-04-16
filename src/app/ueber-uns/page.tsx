import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Seit über 35 Jahren und in dritter Generation — lernen Sie die Familie Schäfer und unsere Haltung kennen.",
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] tracking-[0.18em] uppercase text-warm mb-6 font-medium">
      {children}
    </p>
  );
}

export default function UeberUns() {
  return (
    <>
      {/* Hero */}
      <section className="bg-sand pt-[120px] pb-20 md:pt-[160px] md:pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Über uns</SectionLabel>
          <h1 className="font-heading text-5xl md:text-6xl font-medium text-ink leading-[1.1] max-w-2xl">
            Drei Generationen.<br />
            <em>Eine Haltung.</em>
          </h1>
        </div>
      </section>

      {/* Geschichte */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
            {/* Visuelles Element */}
            <div className="md:col-span-4">
              <div className="bg-sand aspect-[3/4] flex flex-col items-center justify-center gap-4 p-12">
                <p className="font-heading text-7xl font-medium text-ink/20 leading-none">
                  1989
                </p>
                <div className="w-8 h-px bg-warm" />
                <p className="font-heading text-lg text-ink/40 text-center leading-relaxed">
                  Drei<br />Generationen
                </p>
              </div>
            </div>

            {/* Text */}
            <div className="md:col-span-8 space-y-10">
              <div>
                <h2 className="font-heading text-2xl font-medium text-ink mb-5">
                  Wie es begann
                </h2>
                <div className="space-y-4 text-muted leading-relaxed">
                  <p>
                    1989 gründete die Familie Schäfer ihre Versicherungsagentur mit
                    einer klaren Überzeugung: Versicherungsberatung ist
                    Vertrauenssache — und Vertrauen entsteht durch Menschen, nicht
                    durch Strukturen.
                  </p>
                  <p>
                    Was klein begann, ist heute eine gewachsene Agentur mit einem
                    festen Kundenstamm, der sich über Jahrzehnte aufgebaut hat. Viele
                    unserer heutigen Kunden sind die Kinder oder Enkel unserer ersten
                    Kunden.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="font-heading text-2xl font-medium text-ink mb-5">
                  Heute
                </h2>
                <div className="space-y-4 text-muted leading-relaxed">
                  <p>
                    In dritter Generation führen wir die Agentur mit demselben
                    Grundsatz: Wir beraten Menschen — nicht Datensätze. Jeder Kunde
                    hat einen festen Ansprechpartner, der seine Situation kennt und
                    mitdenkt.
                  </p>
                  <p>
                    Das bedeutet auch, dass wir klar sagen, wenn ein teures Produkt
                    nicht das richtige ist. Langfristige Beziehungen entstehen durch
                    Ehrlichkeit — nicht durch den nächsten Abschluss.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Haltung */}
      <section className="bg-sand py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Unsere Haltung</SectionLabel>
          <h2 className="font-heading text-3xl md:text-4xl font-medium text-ink mb-16 max-w-xl leading-snug">
            Was uns antreibt.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Ehrlichkeit vor Abschluss",
                body: "Wir sagen Ihnen, was Sie wirklich brauchen — und erklären Ihnen, warum. Auch wenn das bedeutet, dass wir weniger verkaufen.",
              },
              {
                title: "Erreichbarkeit im Ernstfall",
                body: "Der Moment, in dem Versicherung zählt, ist nicht der Abschluss — es ist der Schadensfall. Dort sind wir für Sie da.",
              },
              {
                title: "Kontinuität statt Anonymität",
                body: "Derselbe Ansprechpartner. Dieselbe Agentur. Jahr für Jahr. Das ist kein Zufall — das ist unser Geschäftsmodell.",
              },
            ].map(({ title, body }) => (
              <div key={title} className="border-t border-line pt-8">
                <h3 className="font-heading text-xl font-medium text-ink mb-4">
                  {title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zitat */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <p className="font-heading text-6xl text-warm/30 leading-none mb-6" aria-hidden>
              "
            </p>
            <blockquote className="font-heading text-2xl md:text-3xl font-medium text-ink leading-snug italic">
              Wir sind nicht hier, um Verträge zu verkaufen. Wir sind hier, damit
              Sie schlafen können — weil Sie wissen, dass jemand mitdenkt.
            </blockquote>
            <p className="text-muted text-sm mt-8">Familie Schäfer</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink py-24">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-medium text-white mb-6">
            Lernen Sie uns persönlich kennen.
          </h2>
          <p className="text-white/60 max-w-xl mx-auto mb-10 leading-relaxed">
            Ein erstes Gespräch kostet nichts — außer etwas Zeit. Und es zeigt
            Ihnen schnell, ob wir zusammenpassen.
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
