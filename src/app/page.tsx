import Link from "next/link";
import ContactForm from "@/components/ContactForm";

/* ─── Hilfskomponente ──────────────────────────────────── */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[10px] tracking-[0.18em] uppercase text-warm mb-6 font-medium">
      {children}
    </p>
  );
}

/* ─── 1. Hero ──────────────────────────────────────────── */
function Hero() {
  return (
    <section className="bg-sand pt-[120px] pb-20 md:pt-[160px] md:pb-28">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Baloise Versicherungsagentur Schäfer</SectionLabel>

        <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-medium text-ink leading-[1.1] max-w-3xl mb-8">
          Seit über 35 Jahren.{" "}
          <em>Nicht trotzdem</em>{" "}
          persönlich — deshalb.
        </h1>

        <p className="text-base md:text-lg text-muted leading-relaxed max-w-2xl mb-12">
          Als Familienunternehmen in dritter Generation beraten wir Privatkunden
          und Unternehmen, die verstehen wollen, was sie absichern — nicht nur,
          dass sie es tun.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <Link
            href="/kontakt"
            className="inline-flex items-center justify-center px-8 py-4 bg-ink text-white text-sm font-medium tracking-wide hover:bg-warm transition-colors duration-200"
          >
            Gespräch anfragen
          </Link>
          <Link
            href="#wer-wir-sind"
            className="inline-flex items-center justify-center px-8 py-4 border border-line text-ink text-sm font-medium tracking-wide hover:border-ink transition-colors duration-200"
          >
            Mehr erfahren ↓
          </Link>
        </div>

        {/* Kennzahlen */}
        <div className="border-t border-line pt-10 grid grid-cols-2 sm:grid-cols-3 gap-8 max-w-xl">
          {[
            { value: "35+", label: "Jahre am Markt" },
            { value: "3.", label: "Generation" },
            { value: "Ein", label: "fester Ansprechpartner" },
          ].map(({ value, label }) => (
            <div key={label}>
              <p className="font-heading text-3xl font-medium text-ink">{value}</p>
              <p className="text-xs text-muted mt-1 tracking-wide">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── 2. Wer wir sind ──────────────────────────────────── */
function Identity() {
  return (
    <section id="wer-wir-sind" className="bg-white py-24 md:py-32 scroll-mt-[72px]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <SectionLabel>Wer wir sind</SectionLabel>
            <h2 className="font-heading text-3xl md:text-4xl font-medium text-ink leading-snug mb-6">
              Drei Generationen.<br />Ein Versprechen.
            </h2>
            <div className="w-10 h-px bg-warm" />
          </div>

          <div className="space-y-5 text-muted leading-relaxed">
            <p>
              Was 1989 begann, ist heute kein Versicherungsbüro im üblichen Sinne.
              Es ist eine Beziehung — zu Kunden, die geblieben sind, die ihre Kinder
              mitgebracht haben und die wissen: Wenn etwas passiert, rufen wir
              Schäfer an.
            </p>
            <p>
              In dritter Generation führen wir diese Agentur mit demselben
              Grundsatz, mit dem sie gegründet wurde: Wir verkaufen keine Policen.
              Wir beraten Menschen.
            </p>
            <p>
              Das bedeutet: Wir erklären, was ein Vertrag wirklich absichert. Wir
              sagen, was Sie brauchen — und was nicht. Und wir sind erreichbar, wenn
              es darauf ankommt.
            </p>
            <Link
              href="/ueber-uns"
              className="inline-flex items-center gap-2 text-sm font-medium text-warm hover:text-ink transition-colors duration-200 pt-2"
            >
              Unsere Geschichte <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── 3. Was uns unterscheidet ─────────────────────────── */
function Differences() {
  const pillars = [
    {
      nr: "01",
      title: "Ein Ansprechpartner",
      body: "Kein Callcenter. Kein Weiterverbinden. Sie kennen uns — und wir kennen Sie. Wenn Sie anrufen, erklärt sich das von selbst.",
    },
    {
      nr: "02",
      title: "Ehrliche Beratung",
      body: "Wir sagen Ihnen, was Sie wirklich brauchen. Und was Sie nicht brauchen. Beides ist Teil unserer Arbeit — auch wenn das zweite uns keinen Abschluss bringt.",
    },
    {
      nr: "03",
      title: "Langfristige Begleitung",
      body: "Unsere Beratung endet nicht mit der Unterschrift. Wir prüfen, ob Ihr Schutz noch zu Ihrem Leben passt — und melden uns, bevor Sie fragen müssen.",
    },
  ];

  return (
    <section className="bg-sand py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Was uns unterscheidet</SectionLabel>
        <h2 className="font-heading text-3xl md:text-4xl font-medium text-ink leading-snug mb-16 max-w-xl">
          Persönlichkeit ist kein Bonus.<br />Es ist das Fundament.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {pillars.map(({ nr, title, body }) => (
            <div key={nr} className="border-t border-line pt-8">
              <p className="font-heading text-sm text-warm mb-4">{nr}</p>
              <h3 className="font-heading text-xl font-medium text-ink mb-4">{title}</h3>
              <p className="text-muted leading-relaxed text-sm">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── 4. Für wen wir arbeiten ──────────────────────────── */
function Audience() {
  return (
    <section className="bg-ink py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div>
            <SectionLabel>Unsere Kunden</SectionLabel>
            <h2 className="font-heading text-3xl md:text-4xl font-medium text-white leading-snug">
              Für wen wir<br />die richtige Wahl sind.
            </h2>
          </div>

          <div className="space-y-8">
            <p className="text-white/70 leading-relaxed">
              Wir passen gut zu Menschen, die eine Versicherung nicht als lästige
              Pflicht sehen, sondern als bewusste Entscheidung — und die wissen
              möchten, was sie unterschrieben haben.
            </p>
            <p className="text-white/70 leading-relaxed">
              Zu Familien, die langfristig denken. Zu Unternehmern, die
              Verlässlichkeit über Schnelligkeit stellen. Zu Menschen, die im
              Ernstfall einen Namen anrufen möchten — keinen Automaten.
            </p>

            <div className="border-t border-white/10 pt-8">
              <p className="text-white/40 text-sm italic leading-relaxed">
                Wenn Ihr wichtigstes Kriterium der niedrigste Preis auf einem
                Vergleichsportal ist, werden wir Sie wahrscheinlich enttäuschen.
                Nicht weil wir teuer sind — sondern weil unsere Leistung in dem
                liegt, was nach dem Abschluss passiert.
              </p>
            </div>

            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center px-8 py-4 border border-white/30 text-white text-sm font-medium tracking-wide hover:border-white hover:bg-white/10 transition-all duration-200"
            >
              Gespräch anfragen
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── 5. Leistungsbereiche ─────────────────────────────── */
function Services() {
  const services = [
    {
      title: "Private Absicherung",
      body: "Haftpflicht, Hausrat, Unfall — die Basis, klar und lückenlos.",
    },
    {
      title: "Familie & Eigenheim",
      body: "Absicherung für das, was am meisten zählt: Ihre Familie und Ihr Zuhause.",
    },
    {
      title: "Vorsorge & Rente",
      body: "Damit Ihr zukünftiges Ich gut versorgt ist — ohne Überraschungen.",
    },
    {
      title: "Betriebliche Versicherung",
      body: "Für Selbstständige und Unternehmen: Schutz, der zur Branche passt.",
    },
    {
      title: "Haftpflicht & Recht",
      body: "Absicherung gegen Forderungen — privat wie gewerblich.",
    },
    {
      title: "Fahrzeuge & Mobilität",
      body: "Kfz-Versicherung ohne Standardformeln — auf Ihre Situation zugeschnitten.",
    },
  ];

  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Leistungsbereiche</SectionLabel>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-medium text-ink leading-snug">
            Was wir abdecken.
          </h2>
          <p className="text-muted text-sm leading-relaxed max-w-sm">
            Von der ersten eigenen Wohnung bis zum eigenen Betrieb — wir begleiten
            Sie durch alle Lebensphasen.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 border-l border-t border-line">
          {services.map(({ title, body }) => (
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

        <div className="mt-10">
          <Link
            href="/leistungen"
            className="inline-flex items-center gap-2 text-sm font-medium text-warm hover:text-ink transition-colors duration-200"
          >
            Alle Leistungsbereiche <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── 6. Kundenstimmen ─────────────────────────────────── */
function Testimonials() {
  const testimonials = [
    {
      quote:
        "Nach dem Wasserschaden war Herr Schäfer am nächsten Tag erreichbar. Ich musste mich um nichts kümmern — er hat alles in die Hand genommen.",
      name: "M. T.",
      detail: "Eigenheimbesitzer",
    },
    {
      quote:
        "Ich bin seit über 20 Jahren Kunde. Was mich hält: Wenn ich anrufe, weiß man, wer ich bin. Das klingt selbstverständlich — ist es aber nicht.",
      name: "K. B.",
      detail: "Selbstständiger",
    },
    {
      quote:
        "Für unser Unternehmen war es wichtig, jemanden zu haben, der mitdenkt. Schäfer hat uns Lücken gezeigt, die wir selbst nicht gesehen hätten.",
      name: "Familie W.",
      detail: "Mittelständischer Betrieb",
    },
  ];

  return (
    <section className="bg-sand py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionLabel>Was Kunden sagen</SectionLabel>
        <h2 className="font-heading text-3xl md:text-4xl font-medium text-ink leading-snug mb-16 max-w-xl">
          Nicht was wir über uns sagen —<br />
          sondern was andere sagen.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map(({ quote, name, detail }) => (
            <div key={name} className="flex flex-col">
              <p
                className="font-heading text-5xl text-warm leading-none mb-4 select-none"
                aria-hidden
              >
                "
              </p>
              <p className="text-muted leading-relaxed text-sm italic flex-1">
                {quote}
              </p>
              <div className="mt-8 pt-6 border-t border-line">
                <p className="text-ink font-medium text-sm">{name}</p>
                <p className="text-muted text-xs mt-0.5">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── 7. Kontakt ───────────────────────────────────────── */
function ContactSection() {
  return (
    <section className="bg-white py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div>
            <SectionLabel>Kontakt</SectionLabel>
            <h2 className="font-heading text-3xl md:text-4xl font-medium text-ink leading-snug mb-6">
              Gespräch anfragen.
            </h2>
            <p className="text-muted leading-relaxed mb-12 max-w-sm">
              Kein Verkaufsgespräch. Kein Druck. Wir hören zu — und sagen Ihnen
              ehrlich, ob und wie wir helfen können.
            </p>

            <div className="space-y-6">
              {[
                { label: "Telefon", value: "+49 (0) 123 456 789" },
                { label: "E-Mail", value: "kontakt@schaefer-baloise.de" },
                { label: "Erreichbarkeit", value: "Mo – Fr, 9 – 18 Uhr" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-muted mb-1">
                    {label}
                  </p>
                  <p className="text-ink text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

/* ─── Hauptseite ───────────────────────────────────────── */
export default function Home() {
  return (
    <>
      <Hero />
      <Identity />
      <Differences />
      <Audience />
      <Services />
      <Testimonials />
      <ContactSection />
    </>
  );
}
