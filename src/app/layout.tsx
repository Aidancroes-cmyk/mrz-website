import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/ui/NavBar";
import PageTransition from "@/components/ui/PageTransition";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MRZ Media | Marketing and Content Agency, Aruba",
  description:
    "Full-service creative and marketing agency in Oranjestad, Aruba. Social media, content, photography, and Google Ads.",
};

const globalJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      name: "MRZ Media",
      url: "https://mrz.media",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Oranjestad",
        addressLocality: "Oranjestad",
        addressRegion: "Aruba",
        addressCountry: "AW",
      },
      description:
        "Full-service marketing and content agency in Oranjestad, Aruba.",
      knowsAbout: [
        "Social Media Marketing",
        "Content Creation",
        "Photography",
        "Google Ads",
        "Brand Development",
      ],
    },
    {
      "@type": "Organization",
      name: "MRZ Media",
      url: "https://mrz.media",
      logo: "https://mrz.media/logo.png",
      sameAs: [
        "https://www.instagram.com/mrzmedia",
        "https://www.facebook.com/mrzmedia",
        "https://www.linkedin.com/company/mrzmedia",
      ],
    },
    {
      "@type": "WebSite",
      name: "MRZ Media",
      url: "https://mrz.media",
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: "https://mrz.media/search?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="antialiased font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        <NavBar />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
