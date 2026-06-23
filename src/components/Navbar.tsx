"use client";

import { useState, useEffect } from "react";
import { Phone, Menu, X } from "lucide-react";
import { clinic, telLink } from "@/lib/clinic";
import WhatsAppButton from "./WhatsAppButton";

const links = [
  { href: "#treatments", label: "Treatments" },
  { href: "#why", label: "Why Dr. Kushwaha" },
  { href: "#doctor", label: "The doctor" },
  { href: "#visit", label: "Visit" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-steel/20 bg-bone/90 backdrop-blur-md">
      <div className="wrap flex items-center justify-between py-3.5">
        {/* Wordmark */}
        <a href="#top" className="group flex flex-col leading-none">
          <span className="h-display text-[1.32rem] text-petrol sm:text-[1.5rem]">
            Kushwaha Clinic
          </span>
          <span className="eyebrow mt-1 text-steel">
            Orthopaedic Care · Kolkata
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-body text-[0.93rem] font-medium text-petrol/80 transition-colors hover:text-amber"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={telLink}
            className="hidden items-center gap-1.5 font-body text-[0.92rem] font-semibold text-petrol hover:text-amber sm:flex"
          >
            <Phone className="h-4 w-4" />
            {clinic.phone.display}
          </a>
          <WhatsAppButton className="hidden px-5 py-2.5 text-[0.9rem] sm:inline-flex" />

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-steel/30 text-petrol lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      {open && (
        <div className="border-t border-steel/20 bg-bone lg:hidden">
          <nav className="wrap flex flex-col gap-1 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 font-display text-lg font-semibold text-petrol hover:bg-mist/60"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-3 px-2">
              <a
                href={telLink}
                className="flex items-center gap-2 font-body font-semibold text-petrol"
              >
                <Phone className="h-4 w-4" />
                {clinic.phone.display}
              </a>
              <WhatsAppButton className="w-full" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
