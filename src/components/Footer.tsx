import { Phone, MapPin, Clock } from "lucide-react";
import { clinic, fullAddress, telLink } from "@/lib/clinic";

export default function Footer() {
  return (
    <footer className="border-t border-steel/20 bg-bone py-12">
      <div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <span className="h-display text-[1.35rem] text-petrol">
            Kushwaha Clinic
          </span>
          <p className="eyebrow mt-1 text-steel">Orthopaedic Care · Kolkata</p>
          <p className="mt-4 max-w-xs font-body text-[0.92rem] leading-relaxed text-ink/65">
            Orthopaedic surgery and joint care led by {clinic.doctor.name}, near
            Girish Park Metro.
          </p>
        </div>

        <div className="font-body text-[0.92rem] text-ink/70">
          <h3 className="h-display text-[0.95rem] text-petrol">Visit</h3>
          <p className="mt-3 flex gap-2.5">
            <MapPin className="h-4 w-4 flex-none text-amber" />
            <span>{fullAddress}</span>
          </p>
          <p className="mt-2.5 flex gap-2.5">
            <Clock className="h-4 w-4 flex-none text-amber" />
            <span>
              {clinic.hours.weekdays}, {clinic.hours.time} · Sun closed
            </span>
          </p>
        </div>

        <div className="font-body text-[0.92rem] text-ink/70">
          <h3 className="h-display text-[0.95rem] text-petrol">Contact</h3>
          <a
            href={telLink}
            className="mt-3 flex items-center gap-2.5 hover:text-amber"
          >
            <Phone className="h-4 w-4 flex-none text-amber" />
            {clinic.phone.display}
          </a>
          <a
            href={`https://wa.me/${clinic.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-block font-semibold text-petrol hover:text-amber"
          >
            Book on WhatsApp →
          </a>
        </div>
      </div>

      <div className="wrap mt-10 flex flex-col gap-2 border-t border-steel/15 pt-6 font-body text-[0.82rem] text-steel sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} Kushwaha Clinic. All rights reserved.
        </p>
        <p>
          Website by{" "}
          <span className="font-semibold text-petrol">Sreeraj H</span>
        </p>
      </div>
    </footer>
  );
}
