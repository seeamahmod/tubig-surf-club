import type { Range } from "../lib/tide";
import type { PhotoName } from "./photos";

export type SurfBreak = {
  slug: string;
  name: string;
  /** Our own grading, as on the home page */
  level: "Beginner" | "Intermediate" | "Advanced" | "All levels";
  /** Chip on the big photo */
  kind: string;
  card: string;
  access: string;
  photo: PhotoName;
  alt: string;
  /** Position of the photo in low, wide frames */
  crop: string;
  wave: string;
  bottom: string;
  tide: string;
  /** Water height in metres on our sample tide at which we go there */
  window: Range;
  season: string;
  hazards: readonly string[];
  about: readonly string[];
  howWeGo: string;
};

/** Nine breaks. The first five are named on the home page. */
export const breaks: readonly SurfBreak[] = [
  {
    slug: "cloud-9",
    name: "Cloud 9",
    level: "Advanced",
    kind: "Right reef",
    card: "Hollow right over shallow reef. Best on mid tide, Sept to Nov.",
    access: "Boardwalk, or 10 min by boat",
    photo: "break-cloud9",
    alt: "A surfer inside a turquoise barrel with a wooden viewing tower on the shore behind",
    crop: "object-[50%_45%]",
    wave: "Right, short, fast and hollow",
    bottom: "Shallow reef",
    tide: "Mid tide. Too shallow at low water.",
    window: [0.7, 1.35],
    season: "September to November",
    hazards: ["Shallow reef under the inside section", "A crowded take off with a clear local order", "Heavy lip on bigger days"],
    about: [
      "This is the wave on the postcards. It stands up quickly, throws over a shallow reef and is finished a few seconds later. On a good day it is one of the best known rights in Asia.",
      "It is also a wave for experienced surfers only. If you do not surf overhead reef breaks at home, watch it from the boardwalk with a coffee. That is a good morning too.",
      "The first boardwalk and tower were destroyed by Typhoon Odette in December 2021. A rebuilt boardwalk opened in July 2022, and work on the tower was still planned in 2026. Ask us what is open when you come.",
    ],
    howWeGo: "Two surfers for one coach, and only after we have surfed with you somewhere else.",
  },
  {
    slug: "jacking-horse",
    name: "Jacking Horse",
    level: "Beginner",
    kind: "Soft reef",
    card: "Crumbly and forgiving, right next to Cloud 9. Our classroom.",
    access: "15 min by boat",
    photo: "break-jacking",
    alt: "Four beginners ride the same small wave on soft boards",
    crop: "object-[50%_35%]",
    wave: "Soft and crumbly, mostly a right",
    bottom: "Reef, with more water over it from mid tide",
    tide: "From about an hour after low, up to high",
    window: [0.55, 1.7],
    season: "All year, gentlest from December to July",
    hazards: ["Sea urchins and bare reef at dead low tide", "A sideways current when the tide runs", "Other lessons around you"],
    about: [
      "Nearly everybody who learns to surf on this island learns here. The wave breaks early, crumbles slowly, and usually stays about chest high or smaller.",
      "At dead low tide the reef lies bare, so we wait. When the tide chart says low at 06:00, we meet at 06:15, warm up, and start as the water comes back.",
    ],
    howWeGo: "Three surfers for one coach, soft boards, booties on everybody.",
  },
  {
    slug: "quiksilver",
    name: "Quiksilver",
    level: "Intermediate",
    kind: "Right reef",
    card: "A steep right that asks for a quick take off. We go on small, clean days.",
    access: "12 min by boat",
    photo: "strip-spray",
    alt: "A surfer throws spray off the top of a blue wave",
    crop: "object-[50%_16%]",
    wave: "Right, steep and fast",
    bottom: "Reef",
    tide: "Mid to high",
    window: [0.9, 1.7],
    season: "Small clean days all year, serious from September",
    hazards: ["Steep take off", "Gets heavy quickly when the swell grows", "Skilled local surfers who know it well"],
    about: [
      "Quiksilver breaks on the same stretch of reef as Jacking Horse, further out, and it is a different animal. The take off is steep and the wall runs away from you.",
      "We call it intermediate because we only bring people here on small, clean days. Many surf guides grade it as an expert wave, and on a solid swell they are right. On those days we go somewhere else.",
    ],
    howWeGo: "Two or three surfers for one coach, never on a day with a building swell.",
  },
  {
    slug: "stimpys",
    name: "Stimpys",
    level: "Advanced",
    kind: "Left reef",
    card: "A long left across the bay that can wall up and hollow out.",
    access: "15 min by boat",
    photo: "break-stimpys",
    alt: "An empty turquoise wave starts to break in clear light",
    crop: "object-center",
    wave: "Left, walled, hollow when it is bigger",
    bottom: "Reef with rocks near the channel",
    tide: "We go from mid to high. Some locals like it lower.",
    window: [0.85, 1.7],
    season: "Strongest from September to November",
    hazards: ["Rocks near the channel", "A long paddle if you miss the boat", "Needs a clean swell to hold its shape"],
    about: [
      "On an island full of rights, Stimpys is the left. It sits on the far side of the bay from Cloud 9, and goofy footers get quite emotional about it.",
      "Good days run a long wall with room for three or four turns. With a small swell and light wind it relaxes enough for strong intermediates.",
    ],
    howWeGo: "On the Dawn Boat Trip, or with a coach when the swell is small.",
  },
  {
    slug: "pacifico",
    name: "Pacifico",
    level: "All levels",
    kind: "North coast",
    card: "Open beach up north. Gentle corners on small days, a serious left on big ones.",
    access: "45 min by van",
    photo: "break-pacifico",
    alt: "A lone surfer on a red board drops down a large turquoise wave",
    crop: "object-[50%_72%]",
    wave: "A long left on the reef, softer peaks along the bay",
    bottom: "Reef, with sandy patches along the beach",
    tide: "Low to mid for the beach, mid for the reef",
    window: [0.3, 1.25],
    season: "April to August for learning, September to November for the big left",
    hazards: ["Strong swell from the open ocean", "Currents along the beach after rain and on big days", "Far from help, so we carry a full first aid kit and a radio"],
    about: [
      "The north has fewer people, longer beaches and slower lunches. The van takes about 45 minutes when the road is clear. Allow an hour.",
      "There is a well known left on the reef for advanced surfers, and there are friendlier peaks along the bay. All levels does not mean all days: when the swell is up, beginners stay in the south.",
    ],
    howWeGo: "A full day by van, with lunch in the village.",
  },
  {
    slug: "rock-island",
    name: "Rock Island",
    level: "Advanced",
    kind: "Right reef",
    card: "A fast right around a rock in the bay. Boat only.",
    access: "20 min by boat",
    photo: "break-rock-island",
    alt: "A clear green wave peels across an empty sea",
    crop: "object-center",
    wave: "Right, fast and often hollow",
    bottom: "Reef",
    tide: "Mid tide",
    window: [0.75, 1.45],
    season: "July to November",
    hazards: ["A current that pulls towards the inside", "A shifting take off", "No way in or out except by boat"],
    about: [
      "South of Stimpys the reef bends around a small rock, and the swell bends with it. The result is a quick right that moves around more than you would like.",
      "The current is the thing to know here. It draws you to the inside, where it is hard to leave. We keep sessions short and the boat close.",
    ],
    howWeGo: "On the Dawn Boat Trip, for surfers who are at home on reef.",
  },
  {
    slug: "daku",
    name: "Daku",
    level: "Intermediate",
    kind: "Soft right",
    card: "A mellow right off a palm island, with lunch on the sand.",
    access: "30 min by boat",
    photo: "break-daku",
    alt: "Palm trees on a white sand point with very clear shallow water in front",
    crop: "object-center",
    wave: "Right, soft and slow",
    bottom: "Deeper reef, offshore",
    tide: "Works on most of the tide",
    window: [0.4, 1.7],
    season: "Best with south swell, around April and May",
    hazards: ["Open water, so stay near the group", "Busy in the late morning", "Sun, for hours"],
    about: [
      "Daku is the biggest of the three small islands off General Luna. The wave breaks well offshore over deeper reef, which makes it kinder than most.",
      "It is a good place for your first green waves once you can paddle and stop. Complete beginners start at Jacking Horse. We go early, because by ten the island tours arrive.",
    ],
    howWeGo: "Reef Progression, Wahine Week and Longboard Days all come here.",
  },
  {
    slug: "cemetery",
    name: "Cemetery",
    level: "Intermediate",
    kind: "Reef peaks",
    card: "Shifting peaks on the outer reef, close to town and rarely busy.",
    access: "10 min by boat",
    photo: "break-cemetery",
    alt: "Palm trees, white sand and rocks along a clear reef shore",
    crop: "object-[50%_45%]",
    wave: "Peaks, with a left when it lines up",
    bottom: "Outer reef",
    tide: "Mid to high",
    window: [0.95, 1.7],
    season: "Clean chest high days, any month",
    hazards: ["A long walk over reef if you go without a boat", "Messy when the wind blows across it", "Reef cuts on the way in"],
    about: [
      "Do not mind the name. On a tidy, chest high day this is the most relaxed hour near town.",
      "Peaks pop up along the outer reef, so there is room to spread out. With the wrong wind it falls apart, and we do not pretend otherwise.",
    ],
    howWeGo: "By boat, because the walk over the reef is hard on feet and on coral.",
  },
  {
    slug: "tuason",
    name: "Tuason",
    level: "Advanced",
    kind: "Left reef",
    card: "A heavy left at the south end of the Cloud 9 reef.",
    access: "10 min by boat",
    photo: "break-tuason",
    alt: "A surfer races along a steep dark blue wave",
    crop: "object-center",
    wave: "Left, steep, often closes out",
    bottom: "Shallow reef and sharp rock",
    tide: "Mid to high, never low",
    window: [1.05, 1.7],
    season: "September to November",
    hazards: ["Closes out without warning", "Sharp rock and urchins if you walk", "Shallow landing"],
    about: [
      "Tuason stands at the southern end of the Cloud 9 reef and breaks like it has somewhere to be. It is steep, thick and short.",
      "We rarely bring guests here. We list it because you will see it from the boat and ask, and because on a small, high tide morning it is a very good lesson in saying no to a wave.",
    ],
    howWeGo: "Only in the last days of a Barrel Clinic, and only if your coach suggests it.",
  },
];

export const breakPath = (b: { slug: string }) => `/breaks/${b.slug}`;
export const breakBySlug = (slug: string | undefined) => breaks.find((b) => b.slug === slug);
