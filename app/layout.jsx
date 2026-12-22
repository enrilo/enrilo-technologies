import "./globals.css";
import CookieConsent from "@/components/CookieConsent";
import GaLoader from "@/components/GaLoader";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SITE } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { siteGraph } from "@/lib/structuredData";

const siteUrl = SITE.url;

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#152238",
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Enrilo Technologies | Custom Web & Mobile Apps, AcadTracker",
    template: "%s | Enrilo Technologies",
  },
  description:
    "Enrilo Technologies is a software company in Vadodara, India, building custom web and mobile apps and AcadTracker, a CRM for education consultancies.",
  keywords: [
    "Enrilo Technologies",
    "AcadTracker",
    "education consultancy software",
    "study abroad CRM",
    "overseas education CRM",
    "education CRM software",
    "student lead management software",
    "education consultancy management system",
    "college placement consultancy software",
    "software company",
    "custom software development",
    "custom web application development",
    "mobile app development",
    "SaaS product studio",
  ],
  authors: [{ name: "Enrilo Technologies" }],
  creator: "Enrilo Technologies",
  publisher: "Enrilo Technologies",
  // No site-wide canonical or og:url: each page sets its own through
  // pageMetadata() in lib/site.js, and the 404 page gets none.
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: SITE.locale,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32", type: "image/x-icon" },
      { url: "/enrilo-icon-regular.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <JsonLd data={siteGraph()} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
        <CookieConsent />
        <GaLoader />
      </body>
    </html>
  );
}
