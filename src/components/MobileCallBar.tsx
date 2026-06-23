import { Phone } from "lucide-react";
import { clinic, telLink, waDefault } from "@/lib/clinic";

export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex border-t border-steel/20 bg-bone/95 backdrop-blur-md sm:hidden">
      <a
        href={telLink}
        className="flex flex-1 items-center justify-center gap-2 py-3.5 font-display text-[0.95rem] font-bold text-petrol"
      >
        <Phone className="h-4 w-4" />
        Call
      </a>
      <a
        href={waDefault}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 items-center justify-center gap-2 bg-amber py-3.5 font-display text-[0.95rem] font-bold text-white"
      >
        WhatsApp
      </a>
      <span className="sr-only">{clinic.phone.display}</span>
    </div>
  );
}
