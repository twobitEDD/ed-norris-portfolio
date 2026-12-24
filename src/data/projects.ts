export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  href?: string;
  gradient: string;
  imageSrc?: string;
  caption: string;
};

/** Featured work — polaroid strip (concept 04) */
export const featuredProjects: Project[] = [
  {
    id: "ergo",
    title: "ERGO.games",
    category: "Interactive",
    description:
      "A personal game console in your browser. Eight live games, no app or account needed, with phones as controllers.",
    href: "https://ergo.games",
    gradient: "linear-gradient(160deg, #2a1f4d, #7c5cc7)",
    imageSrc: "/images/work/ergo.webp",
    caption: "Game console in your browser",
  },
  {
    id: "pokepocket",
    title: "PokePocket",
    category: "Commerce",
    description:
      "A home for Pokémon card collectors. Every listing is a scan of the exact card you'll get, priced against recent sales.",
    href: "https://pokepocket.cards",
    gradient: "linear-gradient(160deg, #5c0f12, #e5383b)",
    imageSrc: "/images/work/pokepocket.webp",
    caption: "Real cards, scanned and priced",
  },
  {
    id: "gardengoods",
    title: "Big E's Garden Goods",
    category: "Local food",
    description:
      "Greenhouse-grown sprouts from Creswell, Oregon. Brand, labels, online shop, and store sales.",
    href: "https://gardengoods.food",
    gradient: "linear-gradient(160deg, #0f3d26, #7fb069)",
    imageSrc: "/images/work/gardengoods.webp",
    caption: "Sprouts, brand & online shop",
  },
  {
    id: "co2true",
    title: "CO2True Platform",
    category: "Technology",
    description:
      "Environmental impact tracking, traceability, and carbon credit issuance — connecting biochar programs, product sales, and auditable reporting.",
    href: "https://co2true.com",
    gradient: "linear-gradient(160deg, #1f4d2e, #3d9b6a)",
    imageSrc: "/images/work/co2true-platform.webp",
    caption: "Environmental intelligence platform",
  },
  {
    id: "co2t-brand",
    title: "CO2T Brand Identity",
    category: "Branding",
    description:
      "Bigfoot mascot, visual identity, and product UX designed from scratch for CO2T's soil additive and carbon business.",
    href: "https://co2t.earth",
    gradient: "linear-gradient(160deg, #3d2a14, #8a6548)",
    imageSrc: "/images/work/co2t-mascot.png",
    caption: "Brand identity & mascot system",
  },
  {
    id: "fishfight",
    title: "FishFight",
    category: "Interactive",
    description:
      "Catch, breed, and battle monstrous magical fish on an endless alien sea. Now live on ERGO.games.",
    href: "https://ergo.games/play/fishfight",
    gradient: "linear-gradient(160deg, #0a3d5c, #2a8fc9)",
    imageSrc: "/images/work/fishfight.webp",
    caption: "Monster fish, live on ERGO.games",
  },
];

export const projects: Project[] = [
  ...featuredProjects,
  {
    id: "agency",
    title: "Agency Client Work",
    category: "Marketing",
    description:
      "Contract production for Google, adidas, and Dell through Nice Touch, Uncorked, and other agencies.",
    gradient: "linear-gradient(160deg, #1a3a5c, #4da4c9)",
    caption: "Google · adidas · Dell",
  },
];
