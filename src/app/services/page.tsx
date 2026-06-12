import type { Metadata } from "next";
import SectionLabel from "@/components/ui/SectionLabel";
import NeonText from "@/components/ui/NeonText";
import GlassCard from "@/components/ui/GlassCard";
import GradientButton from "@/components/ui/GradientButton";
import AnimatedSection from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Marketing Services | MRZ Media, Aruba",
  description:
    "Social media management, content creation, photography, Google Ads, and brand development for businesses in Aruba. Full-service from MRZ Media.",
};

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

const SERVICES = [
  {
    name: "Social Media Management",
    description:
      "We manage your Instagram and Facebook so you do not have to. Strategy, content, captions, and posting handled every month.",
    deliverables: [
      "Monthly content calendar",
      "12 to 18 posts per month",
      "Monthly reporting",
    ],
    iconGradient: "linear-gradient(135deg, #A02192, #1B1CC6)",
  },
  {
    name: "Content Creation",
    description:
      "Photos, videos, and graphics that make your brand look world-class. Shot and produced in Aruba by our in-house team.",
    deliverables: [
      "Professional photography",
      "Branded graphics",
      "Short-form video",
    ],
    iconGradient: "linear-gradient(135deg, #1B1CC6, #239482)",
  },
  {
    name: "Photography and Videography",
    description:
      "Commercial-grade visuals for hospitality, F&B, real estate, and product brands. Captured and edited to a professional standard.",
    deliverables: [
      "Half-day and full-day shoot packages",
      "Edited deliverables",
      "Usage rights",
    ],
    iconGradient: "linear-gradient(135deg, #239482, #A02192)",
  },
  {
    name: "Google Ads Management",
    description:
      "Data-driven paid search campaigns that generate leads and bookings. We handle setup, copy, targeting, and optimization.",
    deliverables: [
      "Campaign setup",
      "Weekly optimization",
      "Monthly performance report",
    ],
    iconGradient: "linear-gradient(135deg, #A02192, #1B1CC6, #239482)",
  },
  {
    name: "Marketing Strategy Retainer",
    description:
      "Senior marketing direction without hiring a full-time CMO. Monthly strategy sessions, campaign planning, and execution oversight.",
    deliverables: [
      "Monthly strategy call",
      "Campaign roadmap",
      "Priority access to the MRZ team",
    ],
    iconGradient: "linear-gradient(135deg, #1B1CC6, #A02192)",
  },
  {
    name: "Brand Development",
    description:
      "Brand identity, messaging, and positioning built to last. We create the foundation your marketing runs on.",
    deliverables: [
      "Brand guidelines",
      "Logo direction",
      "Messaging framework",
    ],
    iconGradient: "linear-gradient(135deg, #239482, #1B1CC6)",
  },
];

const FAQ_ITEMS = [
  {
    q: "How much does social media management cost in Aruba?",
    a: "MRZ Media's social media management packages are tailored to each client's needs and platform requirements. We offer monthly retainers covering strategy, content creation, scheduling, and reporting. Contact us for a custom quote.",
  },
  {
    q: "Do you offer photography services for businesses in Aruba?",
    a: "Yes. MRZ Media provides commercial photography and videography for businesses across Aruba including hospitality, F&B, real estate, automotive, and retail. We offer half-day and full-day shoot packages with fully edited deliverables.",
  },
  {
    q: "Can MRZ Media manage Google Ads for my Aruba business?",
    a: "Yes. We manage Google Ads campaigns for local businesses in Aruba including search, display, and performance max campaigns. Our service covers campaign setup, keyword strategy, ad copy, and ongoing optimization.",
  },
  {
    q: "What is a marketing strategy retainer?",
    a: "A marketing strategy retainer with MRZ Media gives your business access to senior marketing direction on a monthly basis. This includes a strategy session, campaign planning, and execution oversight without the cost of a full-time marketing hire.",
  },
];

// ---------------------------------------------------------------------------
// JSON-LD (defined after data arrays it references)
// ---------------------------------------------------------------------------

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    ...SERVICES.map((s) => ({
      "@type": "Service",
      name: s.name,
      provider: {
        "@type": "Organization",
        name: "MRZ Media",
        url: "https://mrz.media",
      },
      areaServed: { "@type": "Place", name: "Aruba" },
      description: s.description,
    })),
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

export default function ServicesPage() {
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
        <section className="bg-dark pt-40 pb-24 px-6">
          <AnimatedSection className="max-w-4xl mx-auto flex flex-col items-center text-center gap-5">
            <SectionLabel text="Our Services" gradient />
            <NeonText as="h1" size="5xl" className="text-balance leading-tight">
              Everything Your Brand Needs to Grow
            </NeonText>
            <p className="text-silver/80 text-lg leading-relaxed max-w-[620px]">
              From content creation to paid ads, MRZ Media delivers full-service
              marketing for businesses in Aruba and the Caribbean.
            </p>
          </AnimatedSection>
        </section>

        {/* ----------------------------------------------------------------
            SERVICE CARDS
        ---------------------------------------------------------------- */}
        <section className="bg-dark pb-28 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-7">
            {SERVICES.map((service, i) => (
              <AnimatedSection key={service.name} delay={i * 0.07}>
                <GlassCard className="h-full p-8 flex flex-col gap-5">

                  {/* Icon placeholder */}
                  <div
                    className="w-11 h-11 rounded-[10px] shrink-0"
                    style={{ background: service.iconGradient }}
                    aria-hidden="true"
                  />

                  {/* Heading */}
                  <NeonText as="h3" size="xl" className="leading-snug">
                    {service.name}
                  </NeonText>

                  {/* Description */}
                  <p className="text-silver/70 text-sm leading-relaxed">
                    {service.description}
                  </p>

                  {/* Deliverables */}
                  <div className="flex flex-col gap-2 mt-auto pt-4 border-t border-white/[0.06]">
                    <p
                      className="font-medium tracking-[0.08em] uppercase text-magenta"
                      style={{ fontSize: "10px" }}
                    >
                      What you get
                    </p>
                    <ul className="flex flex-col gap-1">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-silver/60 text-sm"
                        >
                          <span
                            className="w-1 h-1 rounded-full shrink-0"
                            style={{ background: "#A02192" }}
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="mt-4">
                    <GradientButton label="Learn More" href="#" />
                  </div>

                </GlassCard>
              </AnimatedSection>
            ))}
          </div>
        </section>

        {/* ----------------------------------------------------------------
            FAQ
        ---------------------------------------------------------------- */}
        <section className="bg-dark py-24 px-6">
          <AnimatedSection className="max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center mb-12 gap-4">
              <SectionLabel text="FAQ" gradient />
              <NeonText as="h2" size="3xl" className="text-balance">
                Questions About Our Services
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
