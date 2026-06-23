"use client";

import { useState } from "react";
import { concernOptions, waConcern, waDefault } from "@/lib/clinic";
import WhatsAppButton from "./WhatsAppButton";
import Reveal from "./Reveal";

export default function FinalCta() {
  const [concern, setConcern] = useState("");
  const href = concern ? waConcern(concern) : waDefault;

  return (
    <section className="relative overflow-hidden bg-petrol py-20 text-bone sm:py-24">
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-amber/10 blur-3xl"
      />
      {/* the spine resolves into its final node here */}
      <svg
        aria-hidden
        viewBox="0 0 40 120"
        className="absolute left-1/2 top-0 h-24 w-10 -translate-x-1/2"
      >
        <path
          d="M20 0c-6 30 6 50 0 80"
          fill="none"
          stroke="var(--steel)"
          strokeOpacity="0.5"
          strokeWidth="1.4"
        />
        <circle cx="20" cy="86" r="5" fill="var(--amber)" />
        <circle
          cx="20"
          cy="86"
          r="11"
          fill="var(--amber)"
          opacity="0.16"
          className="animate-nodePulse"
        />
      </svg>

      <div className="wrap relative pt-12 text-center">
        <Reveal>
          <h2 className="h-display mx-auto max-w-2xl text-[2.1rem] leading-tight sm:text-[2.8rem]">
            Pain that&apos;s been waiting? Don&apos;t let it set in.
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-body text-[1.04rem] text-bone/75">
            Tell us what&apos;s troubling you and book on WhatsApp — Dr. Kushwaha
            will take it from there.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mx-auto mt-9 flex max-w-md flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <label className="sr-only" htmlFor="concern">
              Your concern
            </label>
            <select
              id="concern"
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
              className="w-full rounded-full border border-white/25 bg-petrol-d/80 px-5 py-3.5 font-body text-[0.95rem] text-bone outline-none transition-colors focus:border-amber sm:w-auto"
            >
              <option value="">My concern is…</option>
              {concernOptions.map((c) => (
                <option key={c} value={c} className="text-ink">
                  {c[0].toUpperCase() + c.slice(1)}
                </option>
              ))}
            </select>
            <WhatsAppButton href={href} className="w-full sm:w-auto" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
