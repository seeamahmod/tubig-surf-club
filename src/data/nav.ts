export type NavLink = { label: string; to: string };

export const mainNav: readonly NavLink[] = [
  { label: "Programs", to: "/programs" },
  { label: "Breaks", to: "/breaks" },
  { label: "Coaches", to: "/coaches" },
  { label: "Stay", to: "/stay" },
  { label: "Journal", to: "/journal" },
];

/** Second list in the mobile menu. */
export const moreNav: readonly NavLink[] = [
  { label: "Prices", to: "/prices" },
  { label: "Surf report", to: "/surf-report" },
  { label: "Getting here", to: "/getting-here" },
  { label: "Reef and safety", to: "/reef-and-safety" },
  { label: "Stories", to: "/stories" },
  { label: "Contact", to: "/contact" },
];

export const footerColumns: readonly { title: string; links: readonly NavLink[] }[] = [
  {
    title: "Club",
    links: mainNav.slice(0, 4),
  },
  {
    title: "Help",
    links: [
      { label: "Surf report", to: "/surf-report" },
      { label: "Getting here", to: "/getting-here" },
      { label: "FAQ", to: "/faq" },
      { label: "Gift cards", to: "/gift-cards" },
    ],
  },
  {
    title: "Follow",
    links: ["Instagram", "YouTube", "TikTok", "Strava"].map((label) => ({ label, to: "/contact#follow" })),
  },
];

export const contact = { email: "hello@tubigsurf.ph", phone: "+63 917 482 1306", address: "Tourism Road, General Luna, Siargao 8419" };
