import type { PhotoName } from "./photos";

export type Audience = "Beginners" | "Intermediate" | "Advanced" | "Women only" | "All levels" | "Kids";

export type Program = {
  slug: string;
  name: string;
  length: string;
  unit: string;
  audience: Audience;
  price: number;
  intro: string;
  includes: readonly [string, string, string];
  photo: PhotoName;
  alt: string;
  /** What to be able to do before booking */
  before: string;
  /** Longer text on the detail page */
  about: readonly string[];
  plan: readonly { when: string; title: string; text: string }[];
  breaks: readonly string[];
  coach: string;
  notIncluded: string;
};

/** The first four are the accordion on the home page, in the order of the design. */
export const programs: readonly Program[] = [
  {
    slug: "learn-to-surf",
    name: "Learn to Surf",
    length: "3 days",
    unit: "per person, 3 days",
    audience: "Beginners",
    price: 7900,
    intro: "Three mornings on the soft inside reef at Jacking Horse. Paddling, pop up, wave choice and how to fall safely on coral.",
    includes: ["6 hours in the water", "Video clip of your best wave", "Coconut and mango after every session"],
    photo: "program-learn",
    alt: "A coach in the water steadies a laughing beginner as she stands up on a soft board",
    before: "You can swim 50 metres without stopping. That is all.",
    about: [
      "Three days in a row is the shortest time in which surfing starts to stick. Day one feels like chaos, day two your feet land where they should, and on day three you begin to look at the wave instead of the board.",
      "We stay on the inside at Jacking Horse, where the waves have already lost most of their push. Your coach is in the water next to you, not on the beach with a whistle.",
    ],
    plan: [
      { when: "Day 1", title: "Fall first", text: "Reef rules, how to fall flat, how to cover your head. Then straight into white water for your first rides." },
      { when: "Day 2", title: "Feet and eyes", text: "Pop up on the sand, then twenty of them in the water. You start turning your head to where you want to go." },
      { when: "Day 3", title: "Your own wave", text: "You pick one, you paddle for it, nobody pushes. We film it, and you take the clip home." },
    ],
    breaks: ["jacking-horse"],
    coach: "jun",
    notIncluded: "Room, dinner and travel insurance",
  },
  {
    slug: "reef-progression",
    name: "Reef Progression",
    length: "5 days",
    unit: "per person, 5 days",
    audience: "Intermediate",
    price: 13900,
    intro: "From white water to green waves in five mornings. Angled take offs, trimming along the reef and reading where the next set will stand up.",
    includes: ["10 hours in the water", "Video review every second day", "Three different breaks by boat"],
    photo: "hero-paddle",
    alt: "A surfer paddles over clear water with the reef in plain view below him",
    before: "You stand up most of the time in white water and can paddle for ten minutes.",
    about: [
      "Most people stop improving at the same point: they can stand, but only straight towards the beach. This week is about the turn sideways, and about being in the right place before the wave is there.",
      "We move with the tide. Expect one early start, one lazy one, and at least one morning when the plan changes on the pier because the wind did.",
    ],
    plan: [
      { when: "Day 1", title: "Where you stand", text: "Two hours at Jacking Horse with the camera on, so we both know the starting point." },
      { when: "Days 2 and 3", title: "Green waves", text: "Angled take offs and holding a line. Daku if the south swell is small and clean." },
      { when: "Days 4 and 5", title: "The reef edge", text: "Paddling out by the channel, waiting your turn, and longer rides at the break that suits the tide." },
    ],
    breaks: ["jacking-horse", "daku", "cemetery"],
    coach: "maricel",
    notIncluded: "Room, dinner and travel insurance",
  },
  {
    slug: "wahine-week",
    name: "Wahine Week",
    length: "6 days",
    unit: "per person, 6 days",
    audience: "Women only",
    price: 18900,
    intro: "Six days for women, coached by women. Two hours in the water each morning, a slow afternoon, and nobody who tells you to just go for it.",
    includes: ["12 hours in the water", "Beach yoga on two evenings", "One long lunch on Daku island"],
    photo: "hero-popup",
    alt: "A smiling surfer in a flowered rash guard about to stand up on a small wave",
    before: "Any level. We make two groups when the week starts.",
    about: [
      "Maricel started this week in 2019 because half of her students said the same thing: they surf better when nobody is performing. It has filled up every season since.",
      "The group is never bigger than nine, with three coaches. You can come alone. Most people do, and most of them leave with a group chat.",
    ],
    plan: [
      { when: "Days 1 and 2", title: "Settle in", text: "Easy waves at Jacking Horse, a proper warm up, and dinner together on the first night." },
      { when: "Days 3 and 4", title: "Make it yours", text: "Two groups by level. One works on pop up and wave choice, the other on turning." },
      { when: "Days 5 and 6", title: "Boat days", text: "Out to Daku for softer rights and lunch on the sand. Last morning: everybody's favourite break." },
    ],
    breaks: ["jacking-horse", "daku"],
    coach: "maricel",
    notIncluded: "Room, other meals and travel insurance",
  },
  {
    slug: "cloud-9-barrel-clinic",
    name: "Cloud 9 Barrel Clinic",
    length: "4 days",
    unit: "per person, 4 days",
    audience: "Advanced",
    price: 16500,
    intro: "Four days on the wave that made the island famous. Late drops, a tight line and the calm to stay in when the lip comes over.",
    includes: ["One coach for two surfers", "Water filming from the channel", "Helmet to borrow, and we do suggest it"],
    photo: "strip-sunset",
    alt: "A surfer crouches under the lip of a hollow wave with the low sun behind him",
    before: "You surf overhead reef waves with control and can hold your breath under pressure. We ask, and we check.",
    about: [
      "Cloud 9 is a short, hollow right over a shallow reef. It is not a place to find out whether you are ready, so the first morning is somewhere else, and we are honest about what we see.",
      "We only run the clinic from September to November, when the swell and the wind line up more often. If the waves do not come, we move you to other dates or pay you back.",
    ],
    plan: [
      { when: "Day 1", title: "Check in", text: "A session at Quiksilver to see your take off. After it we talk about the reef, the exits and the etiquette." },
      { when: "Days 2 and 3", title: "The bowl", text: "Short sessions at mid tide. Ten good minutes in the right spot are worth more than two hours of hoping." },
      { when: "Day 4", title: "Slow motion", text: "Every wave from the water camera, frame by frame, then one last paddle out." },
    ],
    breaks: ["cloud-9", "quiksilver"],
    coach: "dodong",
    notIncluded: "Your own board, room and travel insurance",
  },
  {
    slug: "single-lesson",
    name: "Single lesson",
    length: "2 hours",
    unit: "per person, 2 hours",
    audience: "All levels",
    price: 2400,
    intro: "Two hours, one coach for three surfers at most, and a boat to whichever break is kind that morning.",
    includes: ["2 hours with a coach", "Board, rash guard and booties", "Boat to the break and back"],
    photo: "strip-highfive",
    alt: "Coach and student high five in the water after a good wave",
    before: "You can swim. First timers welcome.",
    about: [
      "A single lesson is for people passing through, for people who are not sure yet, and for surfers who want one good look at their pop up.",
      "If you book more days afterwards, we take the ₱2,400 off the price of any program that starts in the same week.",
    ],
    plan: [
      { when: "On the pier", title: "Meet and fit", text: "Board, booties, rash guard. We ask what you have done before and what makes you nervous." },
      { when: "On the sand or boat", title: "Ten dry minutes", text: "How to fall, how to stop, where the channel is." },
      { when: "In the water", title: "Two hours", text: "As many waves as your arms allow. Your coach decides when it is time to rest." },
    ],
    breaks: ["jacking-horse", "daku", "quiksilver"],
    coach: "tala",
    notIncluded: "Video review",
  },
  {
    slug: "surf-and-stay",
    name: "Surf + Stay",
    length: "7 nights",
    unit: "per person, 7 nights",
    audience: "All levels",
    price: 21500,
    intro: "A room by the beach, breakfast every day and five coached mornings with one coach for two surfers.",
    includes: ["7 nights in a Garden Room", "Five coached mornings", "Breakfast and video review"],
    photo: "hammock",
    alt: "A hammock between palm trees with the sea behind it",
    before: "Any level. Tell us yours when you book and we match you with a coach.",
    about: [
      "The house is a few minutes on foot from the pier, so the commute is a pair of flip flops. You surf five mornings, and the two others are for the lagoon, a scooter, or nothing.",
      "The price is per person in a Garden Room. The other rooms add a small amount per night, listed on the Stay page.",
    ],
    plan: [
      { when: "Day 1", title: "Land and breathe", text: "Van from the airport if you want one, a swim, and dinner with whoever is in the house." },
      { when: "Days 2 to 4", title: "Three in a row", text: "Coached mornings, back by 10:00 for breakfast and video." },
      { when: "Day 5", title: "Off", text: "Rest your shoulders. Lorna has a list of lagoons and a list of lunches." },
      { when: "Days 6 and 7", title: "Two more", text: "The break you liked best, then the one you have been looking at all week." },
    ],
    breaks: ["jacking-horse", "daku", "pacifico"],
    coach: "lorna",
    notIncluded: "Flights, lunch, dinner and travel insurance",
  },
  {
    slug: "grom-mornings",
    name: "Grom Mornings",
    length: "3 days",
    unit: "per child, 3 days",
    audience: "Kids",
    price: 6900,
    intro: "Three short mornings for children from 8 to 13. Games first, reef manners second, standing up somewhere in between.",
    includes: ["90 minutes a day in the water", "One coach for two children", "Pancakes on the pier"],
    photo: "strip-run",
    alt: "A girl in a turquoise rash guard balances on a soft board with her arms wide",
    before: "Your child swims 25 metres alone and wants to come. Both count.",
    about: [
      "Children learn to surf by playing in the sea for a long time and hardly noticing the lesson. So we play, with two coaches who are very good at being towed around on soft boards.",
      "A parent stays on the boat or on the boardwalk the whole time. We surf only the smallest waves of the day and stop when the first one gets cold.",
    ],
    plan: [
      { when: "Day 1", title: "Starfish", text: "Floating, falling flat, and why we never stand up on coral." },
      { when: "Day 2", title: "Train rides", text: "Coach and child on one big board, then on two." },
      { when: "Day 3", title: "Show day", text: "Parents on the boardwalk, everybody rides one in." },
    ],
    breaks: ["jacking-horse"],
    coach: "tala",
    notIncluded: "Lunch and childcare after the lesson",
  },
  {
    slug: "dawn-boat-trip",
    name: "Dawn Boat Trip",
    length: "4 hours",
    unit: "per person, 4 hours",
    audience: "Intermediate",
    price: 3200,
    intro: "For surfers who do not need a lesson, only a boat, a captain who knows the reef, and a guide to point at the take off.",
    includes: ["Bangka with captain and guide", "Two breaks in one morning", "Coffee, fruit and water on board"],
    photo: "strip-boat",
    alt: "Surfers sit on the side of a bangka with their feet in clear water",
    before: "You surf green waves on your own and can paddle back to a boat against a light current.",
    about: [
      "We leave in the dark and are in the water when it gets light. Nestor picks the first break from the tide, the second from what the first one looked like.",
      "The guide surfs with you and keeps an eye on the group. He does not coach, but he will tell you where not to be.",
    ],
    plan: [
      { when: "05:15", title: "Pier", text: "Boards on the roof, coffee in your hand, short safety talk." },
      { when: "05:45", title: "First break", text: "Often Rock Island or Stimpys, if the swell has the right angle." },
      { when: "07:30", title: "Second break", text: "The tide has moved, so do we. Back at the pier by about 09:15." },
    ],
    breaks: ["rock-island", "stimpys", "cemetery"],
    coach: "nestor",
    notIncluded: "Coaching and board hire (₱500)",
  },
  {
    slug: "longboard-days",
    name: "Longboard Days",
    length: "2 days",
    unit: "per person, 2 days",
    audience: "Intermediate",
    price: 5900,
    intro: "Two slow days on nine foot boards. Trim, cross step, and the art of doing less on a wave that lets you.",
    includes: ["Longboard from our own rack", "4 hours in the water", "Video of your footwork"],
    photo: "longboard",
    alt: "A surfer sits on her board and looks out over calm blue water",
    before: "You catch unbroken waves and can turn left and right.",
    about: [
      "Small days are not bad days. When everybody else is waiting for swell, we take the long boards out to Daku and walk up and down on them.",
      "Ramil builds and repairs our boards, so on the second afternoon you can see what is inside one.",
    ],
    plan: [
      { when: "Day 1", title: "Glide", text: "Early take offs, a high line, and standing still on purpose." },
      { when: "Day 2", title: "Walk", text: "Cross stepping on the sand, then on the water. Most people fall off laughing." },
    ],
    breaks: ["daku", "jacking-horse"],
    coach: "ina",
    notIncluded: "Room, meals and travel insurance",
  },
];

export const programPath = (p: { slug: string }) => `/programs/${p.slug}`;
export const programBySlug = (slug: string | undefined) => programs.find((p) => p.slug === slug);
export const bookPath = (slug: string) => `/book?program=${slug}`;

/** Groups for the filter on the programs page. */
export const levelGroups: readonly { label: string; has: readonly Audience[] }[] = [
  { label: "All", has: [] },
  { label: "First timers", has: ["Beginners", "All levels", "Women only", "Kids"] },
  { label: "Some experience", has: ["Intermediate", "All levels", "Women only"] },
  { label: "Advanced", has: ["Advanced"] },
  { label: "Kids", has: ["Kids"] },
];
