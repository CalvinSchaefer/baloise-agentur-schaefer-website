"use client";

import { useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<FormState>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("submitting");
    // Platzhalter: hier echte API-Anbindung einfügen
    await new Promise((r) => setTimeout(r, 800));
    setState("success");
  };

  if (state === "success") {
    return (
      <div className="py-8">
        <div className="w-8 h-px bg-warm mb-6" />
        <p className="font-heading text-2xl text-ink mb-4">Vielen Dank.</p>
        <p className="text-muted leading-relaxed">
          Wir haben Ihre Nachricht erhalten und melden uns innerhalb eines Werktags
          persönlich bei Ihnen.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div>
        <label
          htmlFor="name"
          className="block text-[10px] tracking-[0.18em] uppercase text-muted mb-2"
        >
          Ihr Name
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Anna Mustermann"
          className="w-full border border-line bg-white px-4 py-3 text-ink text-sm placeholder:text-muted/40 focus:outline-none focus:border-ink transition-colors duration-200"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-[10px] tracking-[0.18em] uppercase text-muted mb-2"
        >
          E-Mail
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="anna@beispiel.de"
          className="w-full border border-line bg-white px-4 py-3 text-ink text-sm placeholder:text-muted/40 focus:outline-none focus:border-ink transition-colors duration-200"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-[10px] tracking-[0.18em] uppercase text-muted mb-2"
        >
          Ihre Nachricht
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          rows={5}
          placeholder="Womit können wir Ihnen helfen?"
          className="w-full border border-line bg-white px-4 py-3 text-ink text-sm placeholder:text-muted/40 focus:outline-none focus:border-ink transition-colors duration-200 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={state === "submitting"}
        className="w-full bg-ink text-white text-sm font-medium tracking-wide py-4 hover:bg-warm transition-colors duration-200 disabled:opacity-60"
      >
        {state === "submitting" ? "Wird gesendet …" : "Nachricht senden"}
      </button>

      <p className="text-xs text-muted">
        Wir antworten innerhalb eines Werktags. Ihre Daten werden nicht
        weitergegeben.
      </p>
    </form>
  );
}
