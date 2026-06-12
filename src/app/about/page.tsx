import type { Metadata } from "next";
import SectionLabel from "@/components/ui/SectionLabel";
import NeonText from "@/components/ui/NeonText";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedSection from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "About MRZ Media | Marketing Agency, Oranjestad Aruba",
  description:
    "MRZ Media is a four-person full-service marketing agency in Oranjestad, Aruba serving local businesses across hospitality, F&B, automotive, real estate, and more.",
};

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

const TEAM = [
  {
    initials: "CM",
    role: "Co-Managing Director, Creative and Marketing",
    gradient: "linear-gradient(135deg, #A02192, #1B1CC6)",
  },
  {
    initials: "OG",
    role: "Co-Managing Director, Operations and Growth",
    gradient: "linear-gradient(135deg, #1B1CC6, #239482)",
  },
  {
    initials: "CD",
    role: "Creative Director",
    gradient: "linear-gradient(135deg, #239482, #A02192)",
  },
  {
    initials: "CS",
    role: "Content Strategist",
    gradient: "linear-gradient(135deg, #A02192, #239482)",
  },
];

const BRANDS = [
  {
    name: "Everstay Rentals",
    description:
      "Property management and vacation rental marketing in Aruba.",
    gradient: "linear-gradient(135deg, #A02192, #1B1CC6)",
    href: "#",
  },
  {
    name: "TapMi",
    description:
      "NFC-powered digital business cards and review tools.",
    gradient: "linear-gradient(135deg, #1B1CC6, #239482)",
    href: "#",
  },
  {
    name: "MRZ Productions",
    description:
      "Video production and content creation arm.",
    gradient: "linear-gradient(135deg, #239482, #A02192)",
    href: "#",
  },
];

const CLIENTS = [
  "Harbourwalk",
  "GMAX Car Rental",
  "Kompa Nanzi Coffee",
  "Alto Vista Winery",
  "TeckLine Roofing",
  "Primito Pest Control",
  "Eden Embrace",
  "REIA Motors",
];

const FAQ_ITEMS = [
  {
    q: "Where is MRZ Media located?",
    a: "We are based in Oranjestad, Aruba, and serve clients across the island and the wider Caribbean.",
  },
  {
    q: "How big is the MRZ Media team?",
    a: "We are a four-person full-service agency. Our small size means direct access to senior talent on every project.",
  },
  {
    q: "What is the relationship between MRZ Media and its affiliated brands?",
    a: "Everstay Rentals, TapMi, and MRZ Productions are sister brands within the MRZ ecosystem, each serving distinct market needs in Aruba.",
  },
  {
    q: "How do I start working with MRZ Media?",
    a: "Start by contacting us through our Contact page. We will set up a discovery call to learn about your business and goals.",
  },
];

// ---------------------------------------------------------------------------
// JSON-LD (after data arrays it references)
// ---------------------------------------------------------------------------

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      name: "About MRZ Media",
      url: "https://mrz.media/about",
      description:
        "MRZ Media is a four-person full-service marketing and content agency based in Oranjestad, Aruba.",
    },
    {
      "@type": "Organization",
      name: "MRZ Media",
      url: "https://mrz.media",
      foundingLocation: {
        "@type": "Place",
        name: "Oranjestad, Aruba",
      },
      numberOfEmployees: { "@type": "QuantitativeValue", value: 4 },
      subOrganization: BRANDS.map((b) => ({
        "@type": "Organization",
        name: b.name,
        description: b.description,
      })),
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

export default function AboutPage() {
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
        <section className="bg-dark pt-40 pb-20 px-6">
          <AnimatedSection className="max-w-4xl mx-auto flex flex-col items-center text-center gap-5">
            <SectionLabel text="About Us" gradient />
            <NeonText as="h1" size="5xl" className="text-balance leading-tight">
              The Team Behind the Brand
            </NeonText>
          </AnimatedSection>
        </section>

        {/* ----------------------------------------------------------------
            STORY
        ---------------------------------------------------------------- */}
        <section className="bg-dark py-20 px-6">
          <AnimatedSection className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

              {/* Left: heading */}
              <div className="md:sticky md:top-32">
                <NeonText as="h2" size="4xl" className="text-balance leading-tight">
                  Built in Aruba. Built for Aruba.
                </NeonText>
              </div>

              {/* Right: body copy */}
              <div className="flex flex-col gap-6">
                <p className="text-silver/80 text-base leading-relaxed">
                  MRZ Media is a four-person full-service marketing and content
                  agency based in Oranjestad, Aruba. We work with local
                  businesses across hospitality, automotive, food and beverage,
                  real estate, and professional services to build brands that
                  get attention and drive results.
                </p>
                <p className="text-silver/80 text-base leading-relaxed">
                  We operate at the intersection of creative and strategy. Every
                  piece of content we produce serves a business purpose. Every
                  campaign we run is measured against real outcomes. That is how
                  we have built lasting relationships with the brands we work
                  with.
                </p>
              </div>

            </div>
          </AnimatedSection>
        </section>

        {/* ----------------------------------------------------------------
            TEAM
        ---------------------------------------------------------------- */}
        <section className="bg-dark py-20 px-6">
          <AnimatedSection className="max-w-6xl mx-auto">
            <div className="flex flex-col items-center text-center mb-14 gap-4">
              <SectionLabel text="The Team" gradient />
              <NeonText as="h2" size="4xl">
                Small Team. Big Output.
              </NeonText>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {TEAM.map((member, i) => (
                <AnimatedSection key={member.role} delay={i * 0.08}>
                  <GlassCard className="p-7 flex flex-col items-center text-center gap-4">

                    {/* Avatar placeholder */}
                    <div
                      className="w-18 h-18 rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0"
                      style={{
                        background: member.gradient,
                        width: "72px",
                        height: "72px",
                      }}
                      aria-hidden="true"
                    >
                      {member.initials}
                    </div>

                    {/* Name: awaiting copy */}
                    <div
                      className="h-4 w-28 rounded bg-white/10"
                      aria-hidden="true"
                    />
                    {/* NEEDS COPY: Team member name */}

                    {/* Role */}
                    <p className="text-silver/60 text-xs leading-relaxed">
                      {member.role}
                    </p>

                  </GlassCard>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        </section>

        {/* ----------------------------------------------------------------
            AFFILIATED BRANDS
        ---------------------------------------------------------------- */}
        <section className="bg-dark py-20 px-6">
          <AnimatedSection className="max-w-6xl mx-auto">
            <div className="flex flex-col items-center text-center mb-14 gap-4">
              <SectionLabel text="Our Ecosystem" gradient />
              <NeonText as="h2" size="4xl">
                Part of Something Bigger
              </NeonText>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BRANDS.map((brand, i) => (
                <AnimatedSection key={brand.name} delay={i * 0.1}>
                  <GlassCard className="p-8 flex flex-col gap-5 h-full">

                    {/* Brand color accent */}
                    <div
                      className="w-10 h-10 rounded-[8px] shrink-0"
                      style={{ background: brand.gradient }}
                      aria-hidden="true"
                    />

                    <div className="flex flex-col gap-2">
                      <p className="text-white font-bold text-lg">
                        {brand.name}
                      </p>
                      <p className="text-silver/70 text-sm leading-relaxed">
                        {brand.description}
                      </p>
                    </div>

                  </GlassCard>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        </section>

        {/* ----------------------------------------------------------------
            CLIENT LOGOS STRIP
        ---------------------------------------------------------------- */}
        <section className="bg-dark py-16 px-6">
          <AnimatedSection className="max-w-6xl mx-auto">
            <p className="text-center text-silver/50 text-sm tracking-widest uppercase mb-10">
              Trusted by brands in Aruba
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              {CLIENTS.map((name) => (
                <div
                  key={name}
                  className="px-6 py-3 rounded-[10px] border border-white/[0.08] text-silver/50 text-sm font-medium"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  {name}
                </div>
              ))}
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
                Questions About MRZ Media
              </NeonText>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {FAQ_ITEMS.map(({ q, a }) => (
                <GlassCard key={q} className="p-6 flex flex-col gap-3">
                  <p className="text-white font-bold text-base leading-snug">
                    {q}
                  </p>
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
