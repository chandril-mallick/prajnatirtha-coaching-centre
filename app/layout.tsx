import type { Metadata, Viewport } from "next";
import "./globals.css";
import ImageReload from "@/components/ImageReload";

export const metadata: Metadata = {
  metadataBase: new URL("https://prajnatirtha-coaching-centre.vercel.app"),
  title: "Prajnatirtha Coaching Centre | Classes 5–12, CBSE, ICSE, ISC, WBBSE & WBCHSE — Madhyamgram",
  description:
    "Prajnatirtha Coaching Centre, Madhyamgram — Classes 5–12 (CBSE, ICSE, ISC, WBBSE & WBCHSE), all subjects by specialised teachers with 10+ years experience. Physics, Chemistry, Biology, spoken English, public speaking and interview preparation. Rated 5.0 on Google (53 reviews).",
  icons: { icon: "/prajnatirtha-icon.png?v=20261216-3", apple: "/prajnatirtha-icon.png?v=20261216-3" },
  openGraph: {
    title: "Prajnatirtha Coaching Centre — Learn Strong. Score Higher.",
    description:
      "Classes 5–12 — CBSE, ICSE, ISC, WBBSE & WBCHSE — specialised teachers, spoken English and board preparation in Madhyamgram. Estd. 2018.",
    type: "website",
    images: ["/prajnatirtha-logo.png?v=20261216-3"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="/images/real-hero-classroom.jpg?v=20261216-3" fetchPriority="high" />
        <link rel="preload" as="image" href="/prajnatirtha-logo-horizontal-light.png?v=20261216-3" fetchPriority="high" />
        <link rel="preload" as="image" href="/prajnatirtha-logo.png?v=20261216-3" />
      </head>
      <body><ImageReload />{children}</body>
    </html>
  );
}
