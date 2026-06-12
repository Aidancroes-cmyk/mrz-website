import type { Metadata } from "next";
import dynamic from "next/dynamic";
import SectionLabel from "@/components/ui/SectionLabel";
import NeonText from "@/components/ui/NeonText";
import GradientButton from "@/components/ui/GradientButton";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedSection from "@/components/ui/AnimatedSection";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
});

export const metadata: Metadata = {
  title: "MRZ Media | Marketing and Content Agency, Aruba",
  description:
    "MRZ Media is a full-service marketing and content agency based in Oranjestad, Aruba. We help local businesses grow through social media, content creation, photography, and Google Ads.",
};

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

const SERVICES = [
  {
    name: "Social Media Management",
    description: "Strategy, scheduling, and community management across all platforms.",
    iconGradient: "linear-gradient(135deg, #A02192, #1B1CC6)",
  },
  {
    name: "Content Creation",
    description: "Photo, video, and written content crafted for your brand voice.",
    iconGradient: "linear-gradient(135deg, #1B1CC6, #239482)",
  },
  {
    name: "Photography and Videography",
    description: "Professional shoots for products, teams, and brand storytelling.",
    iconGradient: "linear-gradient(135deg, #239482, #A02192)",
  },
  {
    name: "Google Ads Management",
    description: "Data-driven ad campaigns that convert traffic into customers.",
    iconGradient: "linear-gradient(135deg, #A02192, #1B1CC6, #239482)",
  },
  {
    name: "Marketing Strategy Retainer",
    description: "Monthly partnership covering strategy, execution, and reporting.",
    iconGradient: "linear-gradient(135deg, #1B1CC6, #A02192)",
  },
  {
    name: "Brand Development",
    description: "Identity systems, messaging, and visual guidelines built to last.",
    iconGradient: "linear-gradient(135deg, #239482, #1B1CC6)",
  },
];

const WORK_ITEMS = [
  {
    client: "Harbourwalk",
    service: "Social Media Management",
    bgFrom: "#A02192",
    bgTo: "#1B1CC6",
  },
  {
    client: "GMAX Car Rental",
    service: "Google Ads Management",
    bgFrom: "#1B1CC6",
    bgTo: "#239482",
  },
  {
    client: "Kompa Nanzi Coffee",
    service: "Brand Development",
    bgFrom: "#239482",
    bgTo: "#A02192",
  },
];

const FAQ_ITEMS = [
  {
    q: "What does MRZ Media do?",
    a: "MRZ Media is a full-service marketing and content agency based in Oranjestad, Aruba. We provide social media management, content creation, photography, Google Ads management, and brand development for local businesses across the island.",
  },
  {
    q: "Where is MRZ Media located?",
    a: "MRZ Media is based in Oranjestad, Aruba and works primarily with local businesses across hospitality, automotive, food and beverage, real estate, and professional services.",
  },
  {
    q: "What industries does MRZ Media serve?",
    a: "MRZ Media serves clients across hospitality, automotive, food and beverage, real estate, roofing, pest control, interior design, and professional services in Aruba.",
  },
  {
    q: "How do I start a project with MRZ Media?",
    a: "Visit the contact page at mrz.media/contact, fill out the project form, or message us directly on WhatsApp. We respond within one business day and schedule a discovery call to discuss your goals.",
  },
];

// ---------------------------------------------------------------------------
// JSON-LD
// ---------------------------------------------------------------------------

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "MRZ Media",
      url: "https://mrz.media",
      description:
        "Full-service marketing and content agency in Oranjestad, Aruba.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Oranjestad",
        addressCountry: "AW",
      },
    },
    {
      "@type": "WebSite",
      name: "MRZ Media",
      url: "https://mrz.media",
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

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="bg-dark text-silver">

        {/* ----------------------------------------------------------------
            HERO
        ---------------------------------------------------------------- */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark">
          <HeroCanvas />

          {/* Animated gradient atmosphere behind content */}
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-gradient pointer-events-none"
            style={{
              background: "linear-gradient(135deg, #A02192, #1B1CC6, #239482)",
              opacity: 0.12,
            }}
          />

          <div className="relative z-10 flex flex-col items-center text-center px-6 gap-6 max-w-4xl mx-auto">
            <SectionLabel text="Marketing and Content Agency, Aruba" gradient />

            <NeonText as="h1" size="6xl" className="leading-tight text-balance">
              We Make Brands Impossible to Ignore
            </NeonText>

            <p
              className="text-silver leading-relaxed"
              style={{ maxWidth: "560px" }}
            >
              MRZ Media is a full-service creative and marketing agency based in
              Oranjestad, Aruba. We help local businesses grow through content,
              strategy, and digital execution.
            </p>

            <div className="flex flex-wrap gap-4 justify-center mt-2">
              <GradientButton label="See Our Work" href="/work" />
              <GradientButton label="Get In Touch" href="/contact" />
            </div>
          </div>
        </section>

        {/* ----------------------------------------------------------------
            SERVICES
        ---------------------------------------------------------------- */}
        <section className="bg-dark py-28 px-6">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection className="flex flex-col items-center text-center mb-16 gap-4">
              <SectionLabel text="What We Do" gradient />
              <NeonText as="h2" size="4xl" className="text-balance">
                Full-Service Marketing That Moves
              </NeonText>
            </AnimatedSection>

            <AnimatedSection staggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <GlassCard key={service.name} className="p-7 flex flex-col gap-4">
                  <div
                    className="w-12 h-12 rounded-[10px] shrink-0"
                    style={{ background: service.iconGradient }}
                    aria-hidden="true"
                  />
                  <p className="text-white font-bold text-lg leading-snug">
                    {service.name}
                  </p>
                  <p className="text-silver/70 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </GlassCard>
              ))}
            </AnimatedSection>
          </div>
        </section>

        {/* ----------------------------------------------------------------
            WORK TEASER
        ---------------------------------------------------------------- */}
        <section className="bg-dark py-28 px-6">
          <div className="max-w-7xl mx-auto">
            <AnimatedSection className="flex flex-col items-center text-center mb-16 gap-4">
              <SectionLabel text="Recent Work" gradient />
              <NeonText as="h2" size="4xl" className="text-balance">
                Built for Brands That Mean Business
              </NeonText>
            </AnimatedSection>

            <AnimatedSection staggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {WORK_ITEMS.map((item) => (
                <div
                  key={item.client}
                  className="group relative overflow-hidden rounded-[12px] border border-transparent hover:border-magenta transition-all duration-300 cursor-pointer hover:scale-[1.02]"
                  style={{ background: "#0F0F1E" }}
                >
                  {/* Placeholder image area */}
                  <div className="relative h-52 overflow-hidden">
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${item.bgFrom}33, ${item.bgTo}33)`,
                      }}
                    />
                    {/* Gradient overlay fading to card background */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to bottom, transparent 40%, #0F0F1E 100%)",
                      }}
                    />
                  </div>

                  <div className="px-6 pb-6 flex flex-col gap-1">
                    <p className="text-white font-bold text-lg">{item.client}</p>
                    <span className="text-magenta text-sm font-medium">
                      {item.service}
                    </span>
                  </div>
                </div>
              ))}
            </AnimatedSection>

            <AnimatedSection className="flex justify-center mt-12">
              <GradientButton label="View All Work" href="/work" />
            </AnimatedSection>
          </div>
        </section>

        {/* ----------------------------------------------------------------
            CONTACT CTA
        ---------------------------------------------------------------- */}
        <section className="relative py-32 px-6 overflow-hidden bg-dark">
          {/* Low-opacity gradient fill */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(135deg, #A02192 0%, #1B1CC6 50%, #239482 100%)",
              opacity: 0.14,
            }}
          />

          <AnimatedSection className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center gap-6">
            <NeonText as="h2" size="4xl" className="text-balance">
              Ready to Grow Your Brand?
            </NeonText>
            <p className="text-silver/80 text-lg leading-relaxed">
              Let us handle the creative. You focus on the business.
            </p>
            <GradientButton label="Start a Project" href="/contact" />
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
                Common Questions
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
