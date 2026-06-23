import Image from "next/image";
import { MapPin, Clock, Navigation, Phone } from "lucide-react";
import { clinic, fullAddress, telLink } from "@/lib/clinic";
import Reveal from "./Reveal";

export default function Visit() {
  return (
    <section id="visit" className="bg-bone py-20 sm:py-24">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow text-steel">Visit us</p>
          <h2 className="h-display mt-3 text-[2rem] text-petrol sm:text-[2.5rem]">
            Find the clinic near Girish Park.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* Map + real interior photo */}
          <Reveal className="flex flex-col gap-6">
            <div className="overflow-hidden rounded-card border border-steel/20 shadow-soft">
              <iframe
                src={clinic.mapsSrc}
                title="Map to Kushwaha Clinic, Chittaranjan Avenue, Kolkata"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[300px] w-full sm:h-[340px]"
              />
            </div>
            <div className="relative overflow-hidden rounded-card border border-steel/20 shadow-soft">
              <Image
                src="/images/clinic-reception.jpg"
                alt="Inside Kushwaha Clinic — the reception desk beneath the backlit clinic sign"
                width={406}
                height={720}
                className="h-[200px] w-full object-cover object-center sm:h-[230px]"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-petrol-d/85 px-3 py-1.5 font-body text-[0.78rem] text-bone/90 backdrop-blur">
                Inside the clinic
              </span>
            </div>
          </Reveal>

          {/* Details */}
          <Reveal delay={0.08}>
            <div className="flex h-full flex-col gap-7 rounded-card border border-steel/20 bg-white/60 p-7 shadow-soft sm:p-8">
              <div className="flex gap-4">
                <MapPin className="mt-0.5 h-5 w-5 flex-none text-amber" />
                <div>
                  <h3 className="h-display text-[1.05rem] text-petrol">
                    Address
                  </h3>
                  <p className="mt-1 font-body text-[0.98rem] leading-relaxed text-ink/75">
                    {fullAddress}
                  </p>
                  <p className="mt-1 font-body text-[0.86rem] text-steel">
                    Plus code: {clinic.plusCode} · {clinic.wayfinding}
                  </p>
                </div>
              </div>

              <div className="flex gap-4 border-t border-steel/15 pt-6">
                <Clock className="mt-0.5 h-5 w-5 flex-none text-amber" />
                <div className="w-full">
                  <h3 className="h-display text-[1.05rem] text-petrol">Hours</h3>
                  <dl className="mt-2 space-y-1.5 font-body text-[0.95rem]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink/75">{clinic.hours.weekdays}</dt>
                      <dd className="font-semibold text-petrol">
                        {clinic.hours.time}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-ink/75">Sunday</dt>
                      <dd className="font-semibold text-steel">
                        {clinic.hours.sunday}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-3 border-t border-steel/15 pt-6 sm:flex-row">
                <a
                  href={clinic.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-amber flex-1"
                >
                  <Navigation className="h-[1.05em] w-[1.05em]" />
                  Get directions
                </a>
                <a
                  href={telLink}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-petrol/25 px-6 py-3.5 font-display text-[0.98rem] font-bold tracking-tight text-petrol transition-colors hover:border-amber hover:text-amber"
                >
                  <Phone className="h-[1.05em] w-[1.05em]" />
                  Call clinic
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
