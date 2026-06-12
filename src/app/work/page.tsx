import type { Metadata } from "next";
import SectionLabel from "@/components/ui/SectionLabel";
import NeonText from "@/components/ui/NeonText";
import GlassCard from "@/components/ui/GlassCard";
import AnimatedSection from "@/components/ui/AnimatedSection";

export const metadata: Metadata = {
  title: "Our Work | MRZ Media",
  description:
    "Portfolio of marketing and content work by MRZ Media for brands across Aruba including Harbourwalk, GMAX, Kompa Nanzi, and more.",
};

// ---------------------------------------------------------------------------
// Static data
// ---------------------------------------------------------------------------

const PORTFOLIO = [
  {
    client: "Harbourwalk",
    service: "Social Media Management",
    description: "Seaside lifestyle district near Aruba's cruise terminal.",
    gradientA: "#A02192",
    gradientB: "#1B1CC6",
    angle: 135,
  },
  {
    client: "GMAX Car Rental",
    service: "Content Creation and Photography",
    description: "Premium car rental brand serving tourists and locals.",
    gradientA: "#1B1CC6",
    gradientB: "#239482",
    angle: 120,
  },
  {
    client: "Kompa Nanzi Coffee",
    service: "Brand Development and Content",
    description:
      "USDA Organic and Rainforest Alliance certified Aruban coffee brand.",
    gradientA: "#239482",
    gradientB: "#A02192",
    angle: 150,
  },
  {
    client: "Alto Vista Winery",
    service: "Social Media Management",
    description: "Boutique winery and experience venue in Aruba.",
    gradientA: "#A02192",
    gradientB: "#239482",
    angle: 110,
  },
  {
    client: "TeckLine Roofing",
    service: "Marketing Strategy and Content",
    description:
      "Professional roofing solutions specializing in asbestos encapsulation.",
    gradientA: "#1B1CC6",
    gradientB: "#A02192",
    angle: 160,
  },
  {
    client: "Primito Pest Control",
    service: "Social Media Management",
    description:
      "Professional pest control services for residential and commercial clients.",
    gradientA: "#239482",
    gradientB: "#1B1CC6",
    angle: 125,
  },
  {
    client: "Eden Embrace",
    service: "Content Creation",
    description: "Wellness and lifestyle brand in Aruba.",
    gradientA: "#A02192",
    gradientB: "#1B1CC6",
    angle: 145,
  },
  {
    client: "REIA Motors",
    service: "Photography and Content",
    description: "Automotive dealership serving the Aruban market.",
    gradientA: "#1B1CC6",
    gradientB: "#A02192",
    angle: 130,
  },
];

const FAQ_ITEMS = [
  {
    q: "Can we see more examples of your work?",
    a: "Reach out via our Contact page and we will share a full portfolio tailored to your industry and goals.",
  },
  {
    q: "Do you work with new businesses as well as established brands?",
    a: "We work with businesses at every stage, from new ventures building their identity to established companies scaling their marketing.",
  },
  {
    q: "How do I start a project with MRZ Media?",
    a: "Contact us through our Contact page. We will schedule a discovery call to understand your goals and put together a proposal.",
  },
  {
    q: "Are all the brands in this portfolio based in Aruba?",
    a: "Yes. All portfolio clients shown are Aruban businesses. We are proud to serve and grow the local market.",
  },
];

// ---------------------------------------------------------------------------
// JSON-LD (after data arrays it references)
// ---------------------------------------------------------------------------

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      name: "Our Work | MRZ Media",
      url: "https://mrz.media/work",
      description:
        "Portfolio of marketing, content, and branding projects for businesses across Aruba.",
      provider: {
        "@type": "Organization",
        name: "MRZ Media",
        url: "https://mrz.media",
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

export default function WorkPage() {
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
            <SectionLabel text="Our Work" gradient />
            <NeonText as="h1" size="5xl" className="text-balance leading-tight">
              Brands We Have Built and Grown
            </NeonText>
            <p className="text-silver/80 text-lg leading-relaxed max-w-[600px]">
              A selection of work across hospitality, automotive, food and
              beverage, and professional services in Aruba.
            </p>
          </AnimatedSection>
        </section>

        {/* ----------------------------------------------------------------
            PORTFOLIO GRID
        ---------------------------------------------------------------- */}
        <section className="bg-dark pb-28 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PORTFOLIO.map((item, i) => (
              <AnimatedSection key={item.client} delay={i * 0.06}>
                <PortfolioCard item={item} />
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
                Questions About Our Portfolio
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

// ---------------------------------------------------------------------------
// Portfolio card: isolated so hover state is self-contained
// ---------------------------------------------------------------------------

type PortfolioItem = (typeof PORTFOLIO)[number];

function PortfolioCard({ item }: { item: PortfolioItem }) {
  const placeholderGradient = `linear-gradient(${item.angle}deg, ${item.gradientA}, ${item.gradientB})`;

  return (
    <article
      className="
        group relative overflow-hidden rounded-[12px] cursor-pointer
        border border-white/[0.08]
        transition-all duration-300
        hover:border-magenta
        hover:scale-[1.02]
        hover:shadow-[0_0_20px_rgba(160,33,146,0.25)]
      "
      style={{ background: "#0F0F1E" }}
    >
      {/* Placeholder image area */}
      <div className="relative h-[240px] overflow-hidden">
        {/* Brand color wash at low opacity */}
        <div
          className="absolute inset-0"
          style={{ background: placeholderGradient, opacity: 0.22 }}
          aria-hidden="true"
        />
        {/* Fade to card background at the bottom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 35%, #0F0F1E 100%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Card content */}
      <div className="px-5 pb-6 pt-1 flex flex-col gap-3">
        {/* Client name */}
        <p className="text-white font-bold text-base leading-snug">
          {item.client}
        </p>

        {/* Service tag */}
        <span
          className="self-start rounded-full text-xs font-medium px-3 py-[5px] border"
          style={{
            background: "rgba(160,33,146,0.2)",
            color: "#A02192",
            borderColor: "rgba(160,33,146,0.3)",
          }}
        >
          {item.service}
        </span>

        {/* Description */}
        <p className="text-silver/60 text-sm leading-relaxed">
          {item.description}
        </p>
      </div>
    </article>
  );
}
