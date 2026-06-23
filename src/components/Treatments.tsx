import { treatments } from "@/lib/clinic";
import { TreatmentGlyph } from "./Glyphs";
import Reveal from "./Reveal";

export default function Treatments() {
  return (
    <section id="treatments" className="relative bg-bone py-20 sm:py-24">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow text-steel">What we treat</p>
          <h2 className="h-display mt-3 max-w-2xl text-[2rem] text-petrol sm:text-[2.5rem]">
            Orthopaedic care, from the break to the recovery.
          </h2>
          <p className="mt-4 max-w-xl font-body text-[1.02rem] leading-relaxed text-ink/70">
            Bone, joint and soft-tissue problems assessed precisely, then
            treated with a plan you understand.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {treatments.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.05}>
              <article className="group h-full rounded-card border border-steel/15 bg-white/60 p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-amber/40 hover:shadow-lift">
                <span className="inline-grid h-14 w-14 place-items-center rounded-2xl bg-petrol/5 text-petrol transition-colors duration-300 group-hover:bg-amber/10 group-hover:text-amber">
                  <TreatmentGlyph glyph={t.glyph} className="h-8 w-8" />
                </span>
                <h3 className="h-display mt-5 text-[1.22rem] text-petrol">
                  {t.name}
                </h3>
                <p className="mt-2.5 font-body text-[0.96rem] leading-relaxed text-ink/70">
                  {t.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
