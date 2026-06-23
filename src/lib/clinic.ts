export const clinic = {
  name: "Kushwaha Clinic",
  shortName: "Kushwaha Clinic",
  tagline: "Get the joint back in motion.",
  doctor: {
    name: "Dr. Rajesh Kushwaha",
    credentials: "Orthopaedic Surgeon",
    field: "Orthopaedics",
    monogram: "RK",
  },
  locality: "North Kolkata",
  url: "https://kushwahaclinic.in",
  rating: "4.3",
  reviewCount: "56",
  phone: { display: "+91 76030 30657", tel: "+917603030657" },
  whatsapp: "917603030657",
  address: {
    line1: "Girish Park Metro Station, 227, Chittaranjan Ave",
    line2: "near INB Gate",
    locality: "Kolkata",
    region: "West Bengal",
    postalCode: "700006",
    country: "IN",
  },
  plusCode: "H9P7+V4 Kolkata",
  geo: {
    latitude: 22.5853,
    longitude: 88.3637,
  },
  hours: {
    weekdays: "Monday to Saturday",
    time: "10:00 AM to 10:00 PM",
    sunday: "Closed",
  },
  wayfinding: "Near Girish Park Metro Station, near INB Gate",
  mapsSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54236735.15563054!2d0.7728157500000109!3d33.93218669707216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027700576f5f97%3A0x1edeeb28064e58e6!2sKUSHWAHA%20CLINIC!5e0!3m2!1sen!2sin!4v1782197372341!5m2!1sen!2sin",
  mapsLink:
    "https://www.google.com/maps/dir/?api=1&destination=Kushwaha+Clinic+Chittaranjan+Avenue+Girish+Park+Kolkata",
  reviewsLink: "https://www.google.com/maps/search/?api=1&query=Kushwaha+Clinic+Kolkata",
} as const;

export const fullAddress = `${clinic.address.line1}, ${clinic.address.line2}, ${clinic.address.locality}, ${clinic.address.region} ${clinic.address.postalCode}`;

export const waLink = (text: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;

export const waDefault = waLink(
  "Hi, I'd like to book an appointment at Kushwaha Clinic."
);

export const waConcern = (concern: string) =>
  waLink(
    `Hi, I'd like to book an appointment at Kushwaha Clinic. My concern is ${concern}.`
  );

export const telLink = `tel:${clinic.phone.tel}`;

/* ------------------------------------------------------------------ */
/* Treatments — orthopaedic services, plain-language descriptions.     */
/* `joint` keys which inline SVG glyph each card uses.                 */
/* ------------------------------------------------------------------ */

export type Treatment = {
  name: string;
  body: string;
  glyph: "fracture" | "shoulder" | "knee" | "sports" | "arthritis" | "rehab";
};

export const treatments: Treatment[] = [
  {
    name: "Fracture care",
    body: "Broken or cracked bones assessed, set, and supported through a clear, monitored healing plan.",
    glyph: "fracture",
  },
  {
    name: "Shoulder dislocation & instability",
    body: "The clinic's signature work — dislocations reduced and recurring instability treated, with surgery when it's the right call.",
    glyph: "shoulder",
  },
  {
    name: "Joint pain — knee, hip, shoulder",
    body: "Persistent joint pain investigated for its real cause, then a plan to settle it and keep you moving.",
    glyph: "knee",
  },
  {
    name: "Sports injuries",
    body: "Ligament, tendon, and overuse injuries managed to get you back to training without rushing the joint.",
    glyph: "sports",
  },
  {
    name: "Arthritis management",
    body: "Long-term knee and joint arthritis managed to ease pain, protect movement, and slow what's wearing down.",
    glyph: "arthritis",
  },
  {
    name: "Post-op rehab guidance",
    body: "Clear, step-by-step recovery instructions after surgery, with the doctor reachable if something doesn't feel right.",
    glyph: "rehab",
  },
];

/* ------------------------------------------------------------------ */
/* Differentiators — real, drawn from reviews.                         */
/* ------------------------------------------------------------------ */

export const differentiators = [
  {
    title: "Reachable",
    body: "Dr. Kushwaha talks to patients on call and message — you're not left guessing after you leave.",
  },
  {
    title: "Clear guidance",
    body: "The procedure and the recovery are explained in plain words, so you know exactly what comes next.",
  },
  {
    title: "Clean, equipped clinic",
    body: "A tidy, well-kept clinic with supportive staff — calm to walk into, easy to come back to.",
  },
];

/* ------------------------------------------------------------------ */
/* Reviews — paraphrased from Google, first-name attribution.          */
/* ------------------------------------------------------------------ */

export const reviews = [
  {
    quote:
      "Had shoulder dislocation surgery here. The recovery has been strong and the doctor explained every step before and after — I always knew what to expect.",
    name: "Md M.",
    topic: "Shoulder surgery",
  },
  {
    quote:
      "Friendly and polite, and genuinely reachable on call or message when you need him. The best for our whole family.",
    name: "Chandni O.",
    topic: "Family care",
  },
  {
    quote:
      "Polite, patient, and clear with explanations. The staff are supportive and the clinic is well looked after.",
    name: "Subrato P.",
    topic: "Clinic experience",
  },
];

export const trustChips = [
  `${clinic.rating} ★ on Google · ${clinic.reviewCount} reviews`,
  "Near Girish Park Metro",
  "Open till 10 PM",
  "6 days a week",
];

/* Concern options that pre-fill the WhatsApp message. */
export const concernOptions = [
  "a fracture",
  "joint pain",
  "a shoulder problem",
  "something else",
];
