/* Single-stroke anatomical / orthopaedic line-art.
   No external images — custom, on-brand, fast. All inherit currentColor. */

import type { Treatment } from "@/lib/clinic";

type GlyphProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

function Fracture({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        {...base}
        d="M17 7c-2.5 0-4 1.6-4 3.6 0 1.8 1.4 2.7 1.4 4.6S13 22 13 24l9 1.5"
      />
      <path
        {...base}
        d="M31 7c2.5 0 4 1.6 4 3.6 0 1.8-1.4 2.7-1.4 4.6S35 22 35 24l-9 1.5"
      />
      <path {...base} d="M22 25.5l4 2-3 3 4 2-3.5 3" strokeWidth={1.9} />
      <path {...base} d="M14.6 33c0 2-1.4 2.9-1.4 4.8 0 2 1.5 3.2 4 3.2" />
      <path {...base} d="M33.4 33c0 2 1.4 2.9 1.4 4.8 0 2-1.5 3.2-4 3.2" />
    </svg>
  );
}

function Shoulder({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {/* scapula + glenoid socket */}
      <path {...base} d="M9 12c5 1.5 8 5 9 10.5" />
      <circle {...base} cx="20.5" cy="25.5" r="3" />
      {/* humeral head into socket, arm bone down */}
      <circle {...base} cx="27" cy="24" r="6.5" />
      <path {...base} d="M30 29.5c1 5 1.5 9 1 14" />
      <path {...base} d="M24 30c-1 4-1.4 8-1 13" />
    </svg>
  );
}

function Knee({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {/* femur */}
      <path {...base} d="M19 6c.5 6 .8 11 .4 15.5" />
      <path {...base} d="M28 6c-.5 6-.6 10-.2 14" />
      <path {...base} d="M19.4 21.5c-.3 2.4 1.8 4 4.3 4s4.3-1.4 4.1-4" />
      {/* patella */}
      <circle {...base} cx="24" cy="24.5" r="2.4" />
      {/* tibia + fibula */}
      <path {...base} d="M21 28c-.6 5-1 9-.6 14" />
      <path {...base} d="M27.5 28c.6 5 1 9 .6 14" />
    </svg>
  );
}

function Sports({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {/* running figure */}
      <circle {...base} cx="29" cy="11" r="3.2" />
      <path {...base} d="M27 16c-3 2-7 2.5-10 1.5" />
      <path {...base} d="M27 16c2.5 1 4.5 3 5.5 6" />
      <path {...base} d="M26 19c-1.5 3-1 6 1 8" />
      <path {...base} d="M27 27c-3.5 1.5-6 4-7 8" />
      <path {...base} d="M27 27c3 .5 5.5 2.5 6.5 6" />
    </svg>
  );
}

function Arthritis({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {/* hand / finger joints */}
      <path {...base} d="M14 40V24c0-1.4 1.1-2.5 2.5-2.5S19 22.6 19 24v-3c0-1.4 1.1-2.5 2.5-2.5S24 19.6 24 21v-1.5c0-1.4 1.1-2.5 2.5-2.5S29 18.1 29 19.5V24" />
      <path {...base} d="M29 24c2-1 4 .4 4 2.5V32c0 4.5-2.5 8-7 8h-6" />
      <circle {...base} cx="16.5" cy="24" r="0.6" />
      <circle {...base} cx="21.5" cy="21" r="0.6" />
      <circle {...base} cx="26.5" cy="19.5" r="0.6" />
    </svg>
  );
}

function Rehab({ className }: GlyphProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {/* recovery arc with milestone nodes */}
      <path {...base} d="M9 35c3-13 12-22 30-23" />
      <circle {...base} cx="11" cy="32" r="2" />
      <circle {...base} cx="22" cy="22" r="2" />
      <circle {...base} cx="35" cy="14" r="2" />
      <path {...base} d="M35 14l3-2M35 14l1 3.5" />
    </svg>
  );
}

const map: Record<Treatment["glyph"], (p: GlyphProps) => JSX.Element> = {
  fracture: Fracture,
  shoulder: Shoulder,
  knee: Knee,
  sports: Sports,
  arthritis: Arthritis,
  rehab: Rehab,
};

export function TreatmentGlyph({
  glyph,
  className,
}: {
  glyph: Treatment["glyph"];
  className?: string;
}) {
  const C = map[glyph];
  return <C className={className} />;
}

/* Large anatomical shoulder illustration — stands in for a photo. */
export function ShoulderArt({ className }: GlyphProps) {
  const s = { ...base, strokeWidth: 1.4 };
  return (
    <svg
      viewBox="0 0 240 280"
      className={className}
      role="img"
      aria-label="Line illustration of a shoulder joint — the scapula, glenoid socket and humeral head"
    >
      {/* clavicle */}
      <path {...s} d="M40 70c30-10 70-12 104-4" />
      {/* scapula body */}
      <path {...s} d="M150 66c34 4 56 26 60 60 4 30-6 58-28 78" />
      <path {...s} d="M150 66c-2 30 4 60 22 84" />
      {/* glenoid socket */}
      <path {...s} d="M150 96c14 2 24 14 24 30s-10 30-26 33" strokeWidth={1.8} />
      {/* humeral head */}
      <circle {...s} cx="128" cy="132" r="34" strokeWidth={1.8} />
      {/* humerus shaft */}
      <path {...s} d="M112 162c-6 36-8 70-4 108" />
      <path {...s} d="M150 160c4 34 4 72-2 110" />
      {/* joint capsule hint */}
      <path
        {...s}
        d="M104 108c-10 8-14 22-10 36"
        strokeDasharray="3 5"
        opacity={0.55}
      />
    </svg>
  );
}
