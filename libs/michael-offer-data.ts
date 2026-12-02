// DATA FOR THE OFFER / VSL PAGE (shown after the Archangel Michael quiz)

export type Seed = { amount: string; link: string; img: string };

/* Checkout per Seed of Faith (Digistore24, product SEU-ID — one plan per amount).
   Tracking params from the landing URL + sid/variant are appended at click time. */
export const SEEDS: Seed[] = [
  { amount: "27",  link: "https://SEU-CHECKOUT-AQUI", img: "seed-27.webp" },
  { amount: "47",  link: "https://SEU-CHECKOUT-AQUI", img: "seed-47.webp" },
  { amount: "77",  link: "https://SEU-CHECKOUT-AQUI", img: "seed-77.webp" },
  { amount: "100", link: "https://SEU-CHECKOUT-AQUI", img: "seed-100.webp" },
];

// photos live in /public/offer — a placeholder with initials is shown if one fails to load
export const WINNERS: { img: string; name: string }[] = [
  { img: "winner-brian.jpg",    name: "Brian Sides" },
  { img: "winner-christine.jpg", name: "Christine & Nick Jane" },
  { img: "winner-deivison.jpg",  name: "Deivison Alves Martins" },
  { img: "winner-robert.webp",    name: "Robert Benaglio" },
  { img: "winner-roberta.webp",   name: "Roberta Trumbo" },
  { img: "winner-terry-kay.webp", name: "Terry Kennedy & Kay Yoxall" },
  { img: "winner-terry.jpg",     name: "Terry Peace" },
  { img: "winner-jamie.webp",    name: "Jamie Kay, England" },
];

// order in which the unlocked "prosperity portals" are listed on the offer page
export const FINAL_ORDER = ["future", "faith", "home", "car", "family", "health", "abundance", "boost", "blocks", "mult"];

export const OFFER = {
  logo: "/logos/michael.png",
  background: "/offer/background.jpg",      // optional; a dark gradient is used when missing
  headline: "You've made it this far… and that's no accident.",
  headlineNamed: (n: string) => `${n}, you've made it this far… and that's no accident.`,
  chooseHead: "Make your choice now",
  chooseHeadNamed: (n: string) => `${n}, make your choice now`,
  seedCta: (amount: string) => `This is the life I choose – $${amount}`,
  warning: {
    title: "⚠ WARNING",
    text: "If you feel you are NOT ready to have the next 6 months of your life completely changed — by an abundance so unusual it will seem strange to those who know you — we recommend that you ignore this message of choice.",
  },
  info: {
    receive: "a personalized digital inspirational Script and the complete Faith & Abundance Blueprint — a 200+ page biblical guide of prayers, scriptures, and daily declarations for every area of your life.",
    badges: ["📩 Delivered instantly by email", "💻 100% digital — no shipping", "🔒 Secure checkout"],
    guarantee: "Backed by our 7-day money-back guarantee — see our Refund Policy.",
  },
  footer: {
    links: [
      { label: "Terms of Use", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Refund Policy", href: "/refund" },
      { label: "Support", href: "/support" },
    ],
    delivery: "Digital product delivered by email after purchase.",
    disclaimer: "Educational and inspirational content. Results vary from person to person. This is not financial, medical, or professional advice.",
  },
};
