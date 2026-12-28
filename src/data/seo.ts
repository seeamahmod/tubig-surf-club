import { breakPath, breaks } from "./breaks";
import { faqGroups } from "./faq";
import { articlePath, articles } from "./journal";
import { programPath, programs } from "./programs";

export const site = {
  name: "Tubig Surf Club",
  lang: "en-PH",
  dir: "ltr" as "ltr" | "rtl",
  locale: "en_PH",
  /** 1200x630 share image in /public */
  image: "/og.jpg",
};

export type PageMeta = {
  path: string;
  /** Unique topic, main keyword first. The site name is added in front, 30 to 60 characters together. */
  title: string;
  /** Unique, 110 to 160 characters */
  description: string;
  noindex?: boolean;
  /** Extra JSON-LD objects (FAQPage, Article, Service). Breadcrumbs are added automatically. */
  jsonLd?: object[];
};

const context = "https://schema.org";

const itemList = (name: string, items: readonly { name: string }[]) => ({
  "@context": context,
  "@type": "ItemList",
  name,
  itemListElement: items.map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.name })),
});

const programText: Record<string, [title: string, description: string]> = {
  "learn-to-surf": ["Learn to surf in 3 days", "Three mornings on the soft inside reef at Jacking Horse in Siargao: falling, pop up, wave choice and a video clip of your best wave. ₱7,900 per person."],
  "reef-progression": ["5 day intermediate surf course", "From white water to green waves in five mornings: angled take offs, trimming and reading the reef, with video review and three breaks by boat in Siargao."],
  "wahine-week": ["Women's surf week in Siargao", "Six days of surfing for women, coached by women, in General Luna, Siargao. Every level, small groups, beach yoga and one long lunch on Daku island."],
  "cloud-9-barrel-clinic": ["Cloud 9 barrel coaching", "Four days of coaching for advanced surfers at Cloud 9: late drops, a tight line and water filming, with one coach for two surfers. September to November."],
  "single-lesson": ["Single surf lesson, 2 hours", "Two hours with a coach, a board, booties and the boat to whichever Siargao break is kind that morning. At most three surfers for one coach. ₱2,400."],
  "surf-and-stay": ["Surf + Stay, 7 nights in Siargao", "Seven nights by the beach in General Luna with breakfast, five coached surf mornings and video review. One coach for two surfers, from ₱21,500 per person."],
  "grom-mornings": ["Surf lessons for kids 8 to 13", "Three short mornings for children from 8 to 13 in Siargao: games first, reef manners second, one coach for two children and a parent always close by."],
  "dawn-boat-trip": ["Dawn surf boat trip in Siargao", "A bangka, a captain, a guide and two breaks in one morning. For surfers who ride green waves on their own. Leaves the General Luna pier at 05:15."],
  "longboard-days": ["Longboard lessons in Siargao", "Two slow days on nine foot boards at Daku and Jacking Horse: trim, cross step and the art of doing less. With video of your footwork. ₱5,900 per person."],
};

const breakText: Record<string, [title: string, description: string]> = {
  "cloud-9": ["Cloud 9 surf guide, Siargao", "Cloud 9 in plain words: a short, hollow right over shallow reef. Level, tide, season, hazards, and who should watch from the boardwalk instead."],
  "jacking-horse": ["Jacking Horse for beginners", "Why most people learn to surf at Jacking Horse in Siargao: soft waves, the right tide, sea urchins at low water and how our lessons run there."],
  quiksilver: ["Quiksilver surf break, Siargao", "A steep, fast right near Cloud 9. We take intermediates there on small, clean days only. Tide, season, hazards and why guides grade it higher."],
  stimpys: ["Stimpys, the left of Siargao", "Stimpys is the long left across the bay from Cloud 9. When it walls up, which tide we choose, the rocks near the channel and how to get there by boat."],
  pacifico: ["Pacifico surf guide, north Siargao", "Pacifico lies about 45 minutes to an hour by van from General Luna: friendly peaks on small days, a serious left in season, and fewer people."],
  "rock-island": ["Rock Island surf break, Siargao", "Rock Island is a fast right that you reach only by boat. What to know about the shifting take off, the current on the inside and the best months."],
  daku: ["Surfing at Daku island", "A mellow right over deeper reef off Daku island, about half an hour by boat from General Luna. Good for first green waves and for longboards."],
  cemetery: ["Cemetery surf break, General Luna", "Cemetery has shifting peaks on the outer reef close to General Luna. Best on clean, chest high days from mid tide. Level, wind and reef notes."],
  tuason: ["Tuason surf break, Siargao", "Tuason is a steep, heavy left at the south end of the Cloud 9 reef. What makes it hard, when it closes out, and why we rarely bring guests there."],
};

const articleText: Record<string, [title: string, description: string]> = {
  "how-to-read-a-tide-table": ["How to read a tide table", "Highs, lows and the hours between: a surf coach explains how to read a tide table and why mid tide is often the best time to surf a reef break."],
  "when-to-come-to-siargao": ["Best time to surf in Siargao", "Big swell from August to November, smaller waves from December to April, warm and mellow days until July. When to come to Siargao for your level."],
  "the-year-after-odette": ["Siargao after Typhoon Odette", "On 16 December 2021 Typhoon Odette hit Siargao first. How the island and the Cloud 9 boardwalk came back, and what you can do as a guest today."],
  "reef-cuts": ["Reef cuts, the first ten minutes", "Clean water, soap, a cover and a clinic: what our crew does after a reef cut, the signs that need a doctor, and how to get fewer cuts at all."],
  "sun-cream-and-coral": ["Sun cream and coral", "Reef safe is not a protected term. What is known about sun cream filters and coral, what to look for on the tube, and why a rash guard comes first."],
  "what-to-pack": ["What to pack for Siargao", "A short packing list for a surf week in Siargao: what to bring, four things to leave at home, and what to know before you fly with a surfboard."],
  "who-goes-first": ["Surf etiquette in five rules", "Who has the right of way, how to paddle around a break, and how to be a good guest in the lineup at Cloud 9. Five rules from one of our coaches."],
  "breakfast-after-surf": ["Breakfast after surfing", "Coconut, mango, garlic rice and an egg at ten in the morning: what we eat on the pier in General Luna after every surf session, and why."],
};

/** One entry per real URL, detail pages included. The build pre-renders each one and lists it in the sitemap. */
const topics: PageMeta[] = [
  { path: "/", title: "Surf lessons in Siargao", description: "Surf lessons, camps and boat trips to nine reef breaks around General Luna, Siargao. Island coaches, small groups and a time that follows the tide." },
  { path: "/programs", title: "Surf programs in Siargao", description: "Nine surf programs in General Luna, Siargao: single lessons, a 3 day beginner course, women's week, kids, longboard, barrel clinic and Surf + Stay.", jsonLd: [itemList("Surf programs", programs)] },
  ...programs.map((p) => ({
    path: programPath(p),
    title: programText[p.slug][0],
    description: programText[p.slug][1],
    jsonLd: [{ "@context": context, "@type": "Service", serviceType: "Surf lesson", name: p.name, description: p.intro, areaServed: "Siargao, Philippines" }],
  })),
  { path: "/breaks", title: "Siargao surf breaks by tide", description: "Cloud 9, Jacking Horse, Quiksilver, Stimpys, Pacifico and four more surf breaks in Siargao. Move the tide on a sample day and see which ones work.", jsonLd: [itemList("Surf breaks around General Luna", breaks)] },
  ...breaks.map((b) => ({ path: breakPath(b), title: breakText[b.slug][0], description: breakText[b.slug][1] })),
  { path: "/coaches", title: "Our surf coaches in Siargao", description: "Meet eight of the fourteen people who coach, film, cook and drive the boats at Tubig Surf Club: who they teach, what they say and what they speak." },
  { path: "/stay", title: "Surf house in General Luna", description: "Four kinds of room in one surf house near the pier in General Luna, Siargao. Prices per night and with seven nights of Surf + Stay, side by side." },
  { path: "/surf-report", title: "Sample surf report, Siargao", description: "How a morning surf report from Tubig Surf Club would look: sample waves, wind and tide for one week, and which break has the right water when." },
  { path: "/getting-here", title: "How to get to Siargao", description: "Flights to Siargao from Clark, Cebu and Davao, the ferry from Surigao to Dapa, transfer times to General Luna, fees, cash and surfboards on small planes." },
  { path: "/prices", title: "Surf lesson prices in Siargao", description: "All prices in pesos and dollars: nine surf programs, four rooms and extras, with a clear table of what each plan includes and how the deposit works." },
  { path: "/journal", title: "Surf journal from Siargao", description: "Tide tables, reef cuts, packing lists, lineup manners and mango: short, useful articles from the coaches and crew of a surf club in General Luna." },
  ...articles.map((a) => ({
    path: articlePath(a),
    title: articleText[a.slug][0],
    description: articleText[a.slug][1],
    jsonLd: [{ "@context": context, "@type": "Article", headline: a.title, description: a.lead, datePublished: a.date, author: { "@type": "Organization", name: site.name } }],
  })),
  { path: "/stories", title: "Stories from our surfers", description: "Mika came for one lesson, Daniel was told no at Cloud 9, Hanna was scared of the reef. Three short stories about what happened next in the water." },
  { path: "/gift-cards", title: "Surf lesson gift cards", description: "Make a gift card for a surf lesson or a whole week in Siargao: choose the program and the picture, write a line and see the card at once. Demo only." },
  { path: "/book", title: "Book a surf lesson in Siargao", description: "Choose a program, a day and a start time that fits the tide, tell us your level and see the total and the deposit. A demo booking without payment." },
  {
    path: "/faq",
    title: "Surfing in Siargao, questions",
    description: "Season, swimming, groups, children, insurance, typhoons, payment and tourist fees: short answers to what people ask before a surf trip to Siargao.",
    jsonLd: [{ "@context": context, "@type": "FAQPage", mainEntity: faqGroups.flatMap((g) => g.items).map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })) }],
  },
  { path: "/reef-and-safety", title: "Reef and surf safety rules", description: "How to fall over coral, what to do in a current, what is on every boat and where to go after an injury. The rules we say out loud before each session." },
  { path: "/contact", title: "Contact the surf club", description: "Ask Coach Jun which program fits, which dates are quiet or how to get a van from the airport. Contact form, address in General Luna and channels." },
  { path: "/privacy", title: "Privacy on this website", description: "This concept website collects nothing: forms stay in your browser, there are no cookies, no analytics and no content from other companies. In plain words." },
  { path: "/terms", title: "Terms of this website", description: "What this concept website is and is not: example prices, demo forms, sample tide data, checked travel facts and the booking rules we would use." },
];

/** The browser tab always starts with the site name. */
const named = (page: PageMeta): PageMeta => ({ ...page, title: `${site.name} | ${page.title}` });

export const pages = topics.map(named);

export const notFound = named({
  path: "/404",
  title: "Page not found",
  description: "This page does not exist or has moved.",
  noindex: true,
});

export const metaFor = (pathname: string) => pages.find((p) => p.path === (pathname.replace(/\/+$/, "") || "/")) ?? notFound;
