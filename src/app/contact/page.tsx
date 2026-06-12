import type { Metadata } from "next";
import SectionLabel from "@/components/ui/SectionLabel";
import NeonText from "@/components/ui/NeonText";
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import AnimatedSection from "@/components/ui/AnimatedSection";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact MRZ Media | Start a Project",
  description:
    "Get in touch with MRZ Media to start a marketing project. Based in Oranjestad, Aruba. Responds within one business day.",
};

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

const FAQ_ITEMS = [
  {
    q: "How quickly does MRZ Media respond to enquiries?",
    a: "We aim to respond to all enquiries within one business day. For urgent requests, message us on WhatsApp for a faster response.",
  },
  {
    q: "What should I include in my message?",
    a: "Tell us your brand name, which service you are interested in, and a brief description of what you are trying to achieve. That is enough to get started.",
  },
  {
    q: "Is there a minimum project size?",
    a: "We do not have a strict minimum. Most of our engagements are ongoing monthly retainers, but we are happy to discuss one-off projects too.",
  },
  {
    q: "Can we meet in person?",
    a: "Yes. We are based in Oranjestad, Aruba, and are happy to meet local clients in person.",
  },
];

// ---------------------------------------------------------------------------
// JSON-LD (after data arrays it references)
// ---------------------------------------------------------------------------

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      name: "Contact MRZ Media",
      url: "https://mrz.media/contact",
      description: "Reach out to MRZ Media to start a marketing or content project.",
    },
    {
      "@type": "LocalBusiness",
      name: "MRZ Media",
      url: "https://mrz.media",
      email: "hello@mrz.media",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Oranjestad",
        addressCountry: "AW",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "hello@mrz.media",
        availableLanguage: ["English", "Dutch", "Papiamento"],
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="bg-dark text-silver">

        {/* ----------------------------------------------------------------
            MAIN TWO-COLUMN LAYOUT
        ---------------------------------------------------------------- */}
        <section className="bg-dark pt-40 pb-28 px-6">
          <AnimatedSection className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-14 items-start">

              {/* LEFT: Form card (60%) */}
              <GlassCard className="p-8 lg:p-10">
                <div className="flex flex-col gap-7">
                  <div className="flex flex-col gap-3">
                    <NeonText as="h2" size="3xl">
                      Start a Project
                    </NeonText>
                    <p className="text-silver/70 text-sm leading-relaxed max-w-md">
                      Tell us about your brand and what you are looking to achieve.
                      We will get back to you within one business day.
                    </p>
                  </div>

                  <ContactForm />
                </div>
              </GlassCard>

              {/* RIGHT: Contact info (40%) */}
              <div className="flex flex-col gap-10 lg:pt-2">

                <div className="flex flex-col gap-6">
                  <SectionLabel text="Get In Touch" gradient />
                  <NeonText as="h3" size="2xl">
                    MRZ Media
                  </NeonText>

                  <dl className="flex flex-col gap-3">
                    <div>
                      <dt className="sr-only">Location</dt>
                      <dd className="text-silver/70 text-sm">Oranjestad, Aruba</dd>
                    </div>
                    <div>
                      <dt className="sr-only">Email</dt>
                      <dd>
                        <a
                          href="mailto:hello@mrz.media"
                          className="text-silver/70 text-sm hover:text-silver transition-colors duration-150"
                        >
                          hello@mrz.media
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt className="sr-only">Website</dt>
                      <dd className="text-silver/70 text-sm">mrz.media</dd>
                    </div>
                  </dl>
                </div>

                <div className="flex flex-col gap-3">
                  <GradientButton
                    label="Message on WhatsApp"
                    href="whatsapp://send"
                  />
                  <p className="text-silver/40 text-xs pl-1">
                    We typically respond within a few hours.
                  </p>
                </div>

                {/* Divider */}
                <div
                  className="h-px w-full"
                  style={{ background: "rgba(255,255,255,0.06)" }}
                  aria-hidden="true"
                />

                {/* Affiliated brands hint */}
                <div className="flex flex-col gap-3">
                  <p
                    className="font-medium tracking-[0.08em] uppercase text-magenta"
                    style={{ fontSize: "10px" }}
                  >
                    Also part of our ecosystem
                  </p>
                  <div className="flex flex-col gap-2">
                    {["Everstay Rentals", "TapMi", "MRZ Productions"].map((b) => (
                      <p key={b} className="text-silver/50 text-xs">
                        {b}
                      </p>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </AnimatedSection>
        </section>

        {/* ----------------------------------------------------------------
            FAQ
        ---------------------------------------------------------------- */}
        <section className="bg-dark py-24 px-6">
          <AnimatedSection className="max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center mb-12 gap-4">
              <SectionLabel text="FAQ" gradient />
              <NeonText as="h2" size="3xl" className="text-balance">
                Questions About Working With Us
              </NeonText>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {FAQ_ITEMS.map(({ q, a }) => (
                <GlassCard key={q} className="p-6 flex flex-col gap-3">
                  <p className="text-white font-bold text-base leading-snug">{q}</p>
                  <p className="text-silver/70 text-sm leading-relaxed">{a}</p>
                </GlassCard>
              ))}
            </div>
          </AnimatedSection>
        </section>

      </main>
    </>
  );
}
