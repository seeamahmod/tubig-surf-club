export type LegalDoc = { path: string; title: string; lead: string; parts: readonly { h: string; p: string }[] };

export const legalPages: readonly LegalDoc[] = [
  {
    path: "/privacy",
    title: "Privacy",
    lead: "The short version: this website does not collect anything about you.",
    parts: [
      { h: "Who we are", p: "Tubig Surf Club is a concept brand. The website was designed and developed by ZynexLab as a piece of studio work. There is no surf school behind it that could use your details." },
      { h: "Forms", p: "The booking form, the contact form, the gift card and the swell note check what you type inside your own browser and then show an answer on the page. Nothing is sent, stored or passed on. When you leave the page, it is gone." },
      { h: "Cookies and tracking", p: "There are no cookies, no analytics, no advertising and no content from other companies. Fonts and photos come from this website itself." },
      { h: "Hosting", p: "Like every website, this one is delivered by a server. The hosting company may keep short technical logs, for example the address of a request and the time, to keep the service safe." },
      { h: "Questions", p: "You can write to ZynexLab through its own website, linked at the bottom of every page." },
    ],
  },
  {
    path: "/terms",
    title: "Terms",
    lead: "What you may expect from this website, and what not.",
    parts: [
      { h: "A concept, not an offer", p: "Programs, prices, rooms, coaches, reviews and dates on this website are examples. You cannot buy or book anything here, and no contract is made when you complete a form." },
      { h: "Information about the island", p: "Facts about Siargao, its breaks, flights and ferries were checked in December 2026. They can change at any time. Always look at the pages of the airline, the ferry company and the local authorities before you travel." },
      { h: "Sea conditions", p: "The surf report and the tide tools show sample data. Never use them to decide whether to go into the water. Ask people on site and follow the coast guard." },
      { h: "Health", p: "Notes on first aid and safety are general information and do not replace a doctor or a trained rescuer." },
      { h: "Example booking rules", p: "If this were a real school, the rules would be: ₱1,000 deposit per person, free cancellation up to 7 days before the start, one free change of date after that, and money back for every session we cancel." },
      { h: "Text and pictures", p: "The code is published under the MIT licence. Photos belong to their makers and are used under the licences named in the project notes." },
    ],
  },
];
