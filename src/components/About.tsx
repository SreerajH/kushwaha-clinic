import { clinic } from "@/lib/clinic";
import Reveal from "./Reveal";
import WhatsAppButton from "./WhatsAppButton";

export default function About() {
  return (
    <section id="doctor" className="bg-petrol py-20 text-bone sm:py-24">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        {/* Monogram tile — intentional stand-in until a real headshot is added.
            TODO: drop a real photo of Dr. Kushwaha into /public/images/doctor.jpg
            and swap this tile for an <Image/> in a bordered frame. */}
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-card border border-amber/30 bg-petrol-d">
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(80%_70%_at_50%_30%,rgba(224,138,43,0.16),transparent_70%)]"
            />
            {/* joint-line accent */}
            <svg
              aria-hidden
              viewBox="0 0 120 200"
              className="absolute inset-0 h-full w-full opacity-25"
            >
              <path
                d="M30 14c-4 40 8 60 0 96 14 6 28 6 60 4"
                fill="none"
                stroke="var(--amber)"
                strokeWidth="1.2"
              />
              <circle cx="30" cy="14" r="3" fill="var(--amber)" />
              <circle cx="30" cy="110" r="3" fill="var(--amber)" />
              <circle cx="90" cy="114" r="3" fill="var(--amber)" />
            </svg>
            <span className="h-display absolute inset-0 grid place-items-center text-[5.5rem] font-black text-amber">
              {clinic.doctor.monogram}
            </span>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow text-amber">About the doctor</p>
            <h2 className="h-display mt-3 text-[2rem] sm:text-[2.5rem]">
              {clinic.doctor.name}
            </h2>
            <p className="mt-1 font-body text-[0.95rem] text-steel">
              {clinic.doctor.credentials} · {clinic.locality}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-6 space-y-4 font-body text-[1.04rem] leading-relaxed text-bone/80">
              <p>
                Dr. Rajesh Kushwaha runs Kushwaha Clinic on Chittaranjan Avenue,
                a short walk from Girish Park Metro. His work centres on the
                shoulder and on getting painful, unstable joints functioning
                again — including dislocation surgery patients return to him for.
              </p>
              <p>
                What patients mention most isn&apos;t a credential — it&apos;s
                how he works: he explains the procedure and the recovery
                plainly, stays reachable on call and message, and keeps the
                clinic clean and properly equipped. Steady, honest orthopaedic
                care, six days a week.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8">
              <WhatsAppButton label="Book a consultation" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
