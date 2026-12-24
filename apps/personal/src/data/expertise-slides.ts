import { technologyAdvisoryImage } from "./career-images";

export type ExpertiseSlideLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ExpertiseSlide = {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  /** Client logo ids from client-logos.ts */
  partnerIds: string[];
  /** Text-only partners when no logo asset exists */
  partnerNotes?: string[];
  technologies: string[];
  links: ExpertiseSlideLink[];
  image?: {
    src: string;
    alt: string;
    objectPosition?: string;
  };
  theme: "co2true" | "ergo" | "consulting";
  glow: "green" | "purple" | "cyan";
};

export const expertiseSlides: ExpertiseSlide[] = [
  {
    id: "co2true",
    eyebrow: "Environmental platform",
    title: "CO2True.com",
    body: "As VP Operations at CO2T (2024–2026), I led software architecture, product design, and brand identity (including the Bigfoot mascot) for soil additive and carbon capture programs. Built e-commerce from the ground up, integrated product sales with environmental impact tracking, and delivered infrastructure for carbon credit issuance.",
    partnerIds: ["co2t"],
    partnerNotes: ["Soil Additive Business", "Biochar & carbon credits"],
    technologies: ["TypeScript", "React", "BigQuery", "E-commerce", "Traceability"],
    links: [
      { label: "CO2True.com", href: "https://co2true.com", external: true },
      { label: "CO2T.earth", href: "https://co2t.earth", external: true },
      { label: "Case study", href: "/projects/co2t-platform" },
    ],
    theme: "co2true",
    glow: "green",
  },
  {
    id: "ergo",
    eyebrow: "Game platform",
    title: "ERGO.games",
    body: "A personal game console in your browser, with eight live games. No app or account needed, and phones work as controllers when a TV or computer is the big screen.",
    partnerIds: [],
    technologies: ["React", "TypeScript", "PostgreSQL", "Web games"],
    links: [{ label: "ERGO.games", href: "https://ergo.games", external: true }],
    theme: "ergo",
    glow: "purple",
  },
  {
    id: "consulting",
    eyebrow: "Full time — Founder & CEO",
    title: "Homeworld Labs",
    body: "The studio I founded in Cottage Grove, Oregon. We build brand, marketing, software, and AI systems for organizations that want bigger impact with less cost and less waste, and we run our own products, ERGO.games and PokePocket, plus the storefront for Big E's Garden Goods.",
    partnerIds: [],
    technologies: ["TypeScript", "React", "Next.js", "AI systems", "Brand design"],
    links: [
      { label: "HomeworldLabs.com", href: "https://homeworldlabs.com", external: true },
      { label: "View all work", href: "/work" },
    ],
    image: technologyAdvisoryImage,
    theme: "consulting",
    glow: "cyan",
  },
];

export const EXPERTISE_AUTO_ADVANCE_MS = 7000;
