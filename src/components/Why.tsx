import { differentiators } from "@/lib/clinic";
import { ShoulderArt } from "./Glyphs";
import Reveal from "./Reveal";

export default function Why() {
  return (
    <section id="why" className="relative bg-mist/45 py-20 sm:py-24">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Reveal>
            <p className="eyebrow text-steel">Why Dr. Kushwaha</p>
            <h2 className="h-display mt-3 max-w-xl text-[2rem] text-petrol sm:text-[2.5rem]">
              The kind of surgeon you can actually reach.
            </h2>
          </Reveal>

          <div className="mt-10 flex flex-col">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.08}>
                <div className="flex gap-5 border-t border-steel/20 py-6">
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-amber ring-4 ring-amber/15" />
                  <div>
                    <h3 className="h-display text-[1.18rem] text-petrol">
                      {d.title}
                    </h3>
                    <p className="mt-1.5 font-body text-[0.98rem] leading-relaxed text-ink/72">
                      {d.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Anatomical line illustration — stands in for a photo, on-brand. */}
        <Reveal delay={0.1}>
          <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center rounded-card border border-steel/20 bg-bone">
            <div
              aria-hidden
              className="absolute inset-0 rounded-card bg-[radial-gradient(70%_60%_at_50%_40%,rgba(224,138,43,0.07),transparent_70%)]"
            />
            <ShoulderArt className="h-[78%] w-[78%] text-petrol" />
            <span className="eyebrow absolute bottom-5 text-steel">
              Shoulder joint · articulation
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
