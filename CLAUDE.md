# MRZ Media — Claude Code Project Guide

## PROJECT

- **Name:** MRZ Media
- **Type:** Full-service marketing and content agency website
- **Location:** Oranjestad, Aruba
- **URL:** mrz.media
- **Affiliated brands:** Everstay Rentals, TapMi, MRZ Productions

## SERVICES

- Social Media Management
- Content Creation
- Photography and Videography
- Google Ads Management
- Marketing Strategy Retainer
- Brand Development

## BRAND COLORS

| Token       | Hex / Value                                                  |
|-------------|--------------------------------------------------------------|
| magenta     | `#A02192`                                                    |
| royalBlue   | `#1B1CC6`                                                    |
| teal        | `#239482`                                                    |
| dark        | `#080812`                                                    |
| silver      | `#C8C8DC`                                                    |
| gradient    | `linear-gradient(to right, #A02192, #1B1CC6, #239482)`       |
| muted surface | `rgba(255,255,255,0.04)`                                   |

## TYPOGRAPHY

- **Heading font:** Inter or Space Grotesk (loaded via Google Fonts / next/font)
- **Weight scale:** 400 regular, 500 medium, 700 bold
- **Base size:** 16px

## DESIGN SYSTEM

### Liquid Glass Cards
```css
backdrop-filter: blur(20px);
background: rgba(255,255,255,0.04);
border: 1px solid rgba(255,255,255,0.08);
border-radius: 16px;
```

### Gradient Border Trick
Use a `::before` pseudo-element with `linear-gradient(to right, #A02192, #1B1CC6, #239482)` and mask composite to produce a gradient-colored border outline.

### Neon Glow
Apply `text-shadow: 0 0 30px rgba(160,33,146,0.6)` to primary headings and CTAs only. Never on body text.

### Hero Gradient Background
Animated slow keyframe shift of the brand gradient across the hero section.

### Section Backgrounds
All section backgrounds use `#080812` unless the element is a glass card.

### Button Style
- Fill: brand gradient
- Text: white
- Border-radius: 8px
- Hover: `scale(1.03)` and neon glow

## CONTENT RULES

- **Zero em dashes** anywhere in any file, copy, metadata, alt text, or schema. Use "and" or rewrite the sentence instead.
- **No placeholder text** ever. If copy is missing, write a comment: `{/* NEEDS COPY */}`
- **No lorem ipsum** under any circumstance.

## SEO RULES

- `generateMetadata` on every single page
- JSON-LD structured data on every page
- Every page needs a FAQ section with `FAQPage` schema
- All images wrapped in `next/image` with descriptive alt text
- No em dashes in any metadata or schema

## STACK

- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- GSAP + @gsap/react (scroll and timeline animations)
- Framer Motion (component-level transitions)
- Three.js + @react-three/fiber + @react-three/drei (3D/WebGL scenes)

## CONVENTIONS

- All routes under `src/app/`
- Shared UI components under `src/components/ui/`
- Section components under `src/components/sections/`
- 3D/canvas components under `src/components/three/`
- Types under `src/types/`
- Constants and brand tokens re-exported from `src/lib/brand.ts`
- Server Components by default; add `"use client"` only when required for interactivity or browser APIs
