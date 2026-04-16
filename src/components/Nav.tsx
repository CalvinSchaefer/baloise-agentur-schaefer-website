"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const links = [
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/leistungen", label: "Leistungen" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-white shadow-sm" : "bg-white/95 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between h-[72px]">
        {/* Wortmarke */}
        <Link href="/" className="flex flex-col leading-none group">
          <span className="font-heading text-xl font-medium text-ink tracking-tight">
            Schäfer
          </span>
          <span className="text-[10px] tracking-[0.18em] uppercase text-warm font-sans font-medium mt-0.5">
            Baloise Versicherungsagentur
          </span>
        </Link>

        {/* Desktop-Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-sm font-medium text-muted hover:text-ink transition-colors duration-200 tracking-wide"
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/kontakt"
              className="text-sm font-medium px-5 py-2.5 bg-ink text-white hover:bg-warm transition-colors duration-200 tracking-wide"
            >
              Gespräch anfragen
            </Link>
          </li>
        </ul>

        {/* Mobile-Button */}
        <button
          className="md:hidden p-2 -mr-2 text-ink"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M17 5L5 17M5 5l12 12" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <path d="M3 6h16M3 11h16M3 16h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile-Menü */}
      {open && (
        <div className="md:hidden bg-white border-t border-line px-6 pt-6 pb-8 flex flex-col gap-6">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-lg font-medium text-ink hover:text-warm transition-colors"
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/kontakt"
            className="mt-2 text-center text-sm font-medium px-5 py-3.5 bg-ink text-white hover:bg-warm transition-colors duration-200 tracking-wide"
            onClick={() => setOpen(false)}
          >
            Gespräch anfragen
          </Link>
        </div>
      )}
    </header>
  );
}
