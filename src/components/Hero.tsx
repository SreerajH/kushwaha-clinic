"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";
import { clinic, trustChips } from "@/lib/clinic";
import WhatsAppButton from "./WhatsAppButton";

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay } }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" className="relative overflow-hidden bg-petrol text-bone">
      {/* soft structural glow, single accent */}
      <div
        aria-hidden
        className="absolute -right-24 top-1/4 h-[460px] w-[460px] rounded-full bg-amber/10 blur-3xl"
      />
      <div className="wrap grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
        <div>
          <motion.p {...rise(0)} className="eyebrow text-amber">
            Orthopaedic Surgery · North Kolkata
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            className="h-display mt-4 text-[2.9rem] leading-[0.98] sm:text-[3.6rem] lg:text-[4.4rem]"
          >
            Get the joint
            <br />
            back <span className="text-amber">in motion.</span>
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-6 max-w-xl font-body text-[1.05rem] leading-relaxed text-bone/80"
          >
            {clinic.doctor.name}, orthopaedic surgeon in {clinic.locality} —
            known for shoulder dislocation surgery and clear, honest recovery
            guidance. Rated {clinic.rating}★ by {clinic.reviewCount} patients.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8 flex flex-wrap gap-3">
            <WhatsAppButton />
            <a href="#treatments" className="btn-ghost">
              See treatments
            </a>
          </motion.div>

          <motion.div
            {...rise(0.32)}
            className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-5 font-body text-[0.86rem] text-bone/70"
          >
            {trustChips.map((chip, i) => (
              <span key={chip} className="flex items-center gap-3">
                {i > 0 && <span className="text-steel">·</span>}
                {i === 0 ? (
                  <span className="inline-flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-amber text-amber" />
                    {chip}
                  </span>
                ) : (
                  chip
                )}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Real clinic exterior — fits the night-petrol palette. */}
        <motion.div
          {...rise(0.2)}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="relative overflow-hidden rounded-card border border-amber/30 shadow-lift">
            <Image
              src="/images/clinic-exterior.jpg"
              alt="Kushwaha Clinic storefront on Chittaranjan Avenue, near Girish Park, Kolkata — lit signage at the entrance"
              width={836}
              height={360}
              priority
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-petrol-d/55 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-4 left-4 rounded-full border border-white/15 bg-petrol-d/90 px-4 py-2 font-body text-[0.8rem] text-bone/85 backdrop-blur">
            {clinic.wayfinding}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
