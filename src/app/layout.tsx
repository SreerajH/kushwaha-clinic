import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { clinic, fullAddress, treatments } from "@/lib/clinic";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const description =
  "Kushwaha Clinic is an orthopaedic clinic near Girish Park Metro in North Kolkata, led by orthopaedic surgeon Dr. Rajesh Kushwaha. Fracture care, shoulder dislocation and instability surgery, joint pain, sports injuries, arthritis and post-op rehab. 4.3 stars from 56 Google reviews. Open Mon–Sat 10 AM–10 PM. Book on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(clinic.url),
  title: {
    default:
      "Kushwaha Clinic | Orthopaedic Surgeon near Girish Park, Kolkata",
    template: "%s · Kushwaha Clinic",
  },
  description,
  keywords: [
    "orthopaedic doctor Girish Park",
    "orthopaedic surgeon North Kolkata",
    "Dr Rajesh Kushwaha",
    "shoulder dislocation surgery Kolkata",
    "fracture treatment Chittaranjan Avenue",
    "joint pain doctor Kolkata",
    "Kushwaha Clinic",
  ],
  authors: [{ name: clinic.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: clinic.url,
    siteName: clinic.name,
    title: "Kushwaha Clinic — Orthopaedic Surgeon near Girish Park, Kolkata",
    description,
    images: [{ url: "/images/clinic-exterior.jpg", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kushwaha Clinic — Orthopaedic Care, North Kolkata",
    description,
    images: ["/images/clinic-exterior.jpg"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["MedicalClinic", "Physician"],
  "@id": `${clinic.url}/#clinic`,
  name: clinic.name,
  medicalSpecialty: "Orthopedic",
  description,
  url: clinic.url,
  telephone: "+91-76030-30657",
  image: `${clinic.url}/images/clinic-exterior.jpg`,
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "227, Chittaranjan Avenue, near INB Gate, Girish Park",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    postalCode: "700006",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: clinic.geo.latitude,
    longitude: clinic.geo.longitude,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: clinic.rating,
    reviewCount: clinic.reviewCount,
    bestRating: "5",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "22:00",
    },
  ],
  physician: {
    "@type": "Physician",
    name: clinic.doctor.name,
    medicalSpecialty: "Orthopedic",
  },
  availableService: treatments.map((t) => ({
    "@type": "MedicalProcedure",
    name: t.name,
  })),
  areaServed: ["Girish Park", "North Kolkata", "Kolkata", "West Bengal"],
  isAcceptingNewPatients: true,
  address_full: fullAddress,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${archivo.variable} ${inter.variable} bg-bone font-body text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
