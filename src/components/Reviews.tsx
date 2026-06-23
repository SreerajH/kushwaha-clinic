import { Star } from "lucide-react";
import { clinic, reviews } from "@/lib/clinic";
import Reveal from "./Reveal";

export default function Reviews() {
  return (
    <section className="bg-bone py-20 sm:py-24">
      <div className="wrap">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-steel">Patient voices</p>
              <h2 className="h-display mt-3 text-[2rem] text-petrol sm:text-[2.5rem]">
                What patients say.
              </h2>
            </div>
            <div className="flex items-center gap-2 font-body text-[0.95rem] text-ink/70">
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < 4 ? "fill-amber text-amber" : "fill-mist text-mist"
                    }`}
                  />
                ))}
              </span>
              <span className="font-semibold text-petrol">{clinic.rating}</span>
              <span>· {clinic.reviewCount} Google reviews</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.06}>
              <figure className="flex h-full flex-col rounded-card border border-steel/15 bg-white/60 p-6 shadow-soft">
                <span className="h-display text-4xl leading-none text-amber/40">
                  &ldquo;
                </span>
                <blockquote className="mt-1 flex-1 font-body text-[0.98rem] leading-relaxed text-ink/80">
                  {r.quote}
                </blockquote>
                <figcaption className="mt-5 border-t border-steel/15 pt-4">
                  <span className="h-display block text-[1.02rem] text-petrol">
                    {r.name}
                  </span>
                  <span className="font-body text-[0.82rem] text-steel">
                    {r.topic}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <a
            href={clinic.reviewsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex font-body text-[0.92rem] font-semibold text-petrol underline decoration-amber/50 underline-offset-4 hover:text-amber"
          >
            Read all {clinic.reviewCount} reviews on Google →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
