import type { Profile } from "./types";

export const profile: Profile = {
  name: "Edd Norris",
  tagline: {
    primary: "Software Production Specialist",
    secondary: "UX & Software & Production",
  },
  headline: "I love building solutions, for fun and function.",
  summary:
    "Nearly twenty years experience from Nintendo Wii credits to software leadership. I connect product vision, engineering craft, and creative production to ship tools people actually use — now full time at Homeworld Labs, the studio I founded in Cottage Grove.",
  summaryExtended:
    "Nearly twenty years experience from Nintendo Wii credits to software leadership — from CO2True carbon platforms to ERGO.games, an online gaming console. I connect product vision, engineering craft, and creative production to ship tools people actually use — now full time at Homeworld Labs, the studio I founded in Cottage Grove.",
  proofStrip: ["Iron Chef Wii", "Family Fun Football", "CO2True"],
  location: "Cottage Grove, Oregon",
  availability:
    "Full time at Homeworld Labs — taking on brand, marketing, software, and AI systems projects",
  links: [
    { label: "Email", url: "mailto:EddNorris@2bitdev.com" },
    { label: "Homeworld Labs", url: "https://homeworldlabs.com" },
    { label: "LinkedIn", url: "https://linkedin.com/in/eddnorris" },
    { label: "GitHub", url: "https://github.com/twobitEDD" },
    { label: "2bit Entertainment", url: "https://github.com/twobitENT" },
    { label: "ERGO.games", url: "https://ergo.games" },
  ],
  badges: [
    { label: "Software innovator", discipline: "software" },
    { label: "Systems thinker", discipline: "operations" },
    { label: "Creative technologist", discipline: "games" },
    { label: "Sustainability advocate", discipline: "environment" },
    { label: "Connector & collaborator", discipline: "marketing" },
  ],
};
