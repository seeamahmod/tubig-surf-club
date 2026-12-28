import type { PhotoName } from "./photos";

export type Article = {
  slug: string;
  title: string;
  topic: "Surf school" | "Reef" | "Island" | "Travel";
  date: string;
  minutes: number;
  by: string;
  photo: PhotoName;
  alt: string;
  lead: string;
  body: readonly { h: string; p: readonly string[] }[];
  /** Page to read or visit next */
  next: { label: string; to: string };
};

export const articles: readonly Article[] = [
  {
    slug: "how-to-read-a-tide-table",
    title: "How to read a tide table before breakfast",
    topic: "Surf school",
    date: "2026-12-06",
    minutes: 5,
    by: "Jun Espejon",
    photo: "shore-aerial",
    alt: "White water washing up a beach, seen from straight above",
    lead: "Two numbers and a clock decide where we surf. Here is how to read them, and why the best time is often between them.",
    body: [
      { h: "Highs, lows and the hour between", p: ["A tide table gives you times and heights: low at 06:00, 0.3 metres, high at 12:10, 1.7 metres. The heights are measured from a fixed level on the sea chart, not from the reef, so 0.3 does not mean you have 30 centimetres under your board.", "Most days here have two highs and two lows, and the whole pattern moves about 50 minutes later each day. That is why your lesson is at 06:15 on Tuesday and 07:00 on Wednesday."] },
      { h: "Why the middle matters", p: ["Around high and low the water hardly moves. In the hours between, it moves most. An old rule of thumb says that half of the change happens in the middle two hours of the six.", "On a reef that means two things. The depth over the coral changes quickly, and so does the current in the channels. A spot that was friendly at eight can be shallow at ten."] },
      { h: "What we do with it", p: ["At Jacking Horse we wait until the water has been rising for about an hour. At Cloud 9 the good window is around mid tide. Daku works on most of the tide, which is why it is our plan B so often.", "Try it on the breaks page: move the tide and see which names stay bright. It is a sample day, so please do not plan a real session with it."] },
    ],
    next: { label: "Move the tide yourself", to: "/breaks" },
  },
  {
    slug: "when-to-come-to-siargao",
    title: "When to come: a surfer's year in Siargao",
    topic: "Travel",
    date: "2026-11-22",
    minutes: 5,
    by: "Maricel Tesado",
    photo: "break-stimpys",
    alt: "An empty turquoise wave in clear morning light",
    lead: "There is no wrong month, only a wrong match between the month and your level. A short guide by season.",
    body: [
      { h: "August to November: the big months", p: ["This is when the strongest swell reaches the east side of the island and when the wind more often blows from the land. Cloud 9 is at its best, contests come to town, and rooms fill up.", "If you are advanced, come now. If it is your first time on a board, you can still learn on the inside, but you will share it."] },
      { h: "December to April: smaller and wetter", p: ["Waves get smaller and friendlier for beginners. It can also rain for days, especially around the turn of the year, and the wind is less polite. Bring a book and a flexible plan.", "The upside: more room in the water and coaches with more time."] },
      { h: "April to July: warm and mellow", p: ["Long, hot days with small waves. South swell can wake up Daku, which is lovely on a longboard. For families and first timers this is our favourite time."] },
      { h: "And typhoons?", p: ["They can hit the Philippines in any month and are most frequent in the second half of the year. We follow PAGASA, and when the coast guard stops boats, we stop too. Book a flight you can change."] },
    ],
    next: { label: "See the nine programs", to: "/programs" },
  },
  {
    slug: "the-year-after-odette",
    title: "The boardwalk, the storm and the year after",
    topic: "Island",
    date: "2026-10-30",
    minutes: 6,
    by: "Lorna Espejon",
    photo: "storm-palms",
    alt: "Palm trees bend in strong wind under a grey green sky",
    lead: "On 16 December 2021, Typhoon Odette crossed Siargao. Five years later people still count from that day.",
    body: [
      { h: "One afternoon", p: ["Odette, known abroad as Rai, made its first landfall on Siargao at half past one in the afternoon. The weather agency measured winds near 195 kilometres per hour. Roofs, trees and boats went, and so did the wooden boardwalk at Cloud 9.", "People outside the Philippines saw pictures of a surf spot without its tower. People here saw their houses."] },
      { h: "What came back first", p: ["Neighbours came back first. Then water, then a few phones, then rice. Waves were never the point, but at some time in January somebody paddled out, and it helped to see it.", "The rebuilt boardwalk opened in July 2022. Palms take longer. You will still see gaps in the tree line on the road north."] },
      { h: "What you can do as a guest", p: ["Come, and spend your money in small places. Eat where the menu is written by hand. Ask your driver about his own house only if he starts the story.", "Do not call the island ruined, and do not call it paradise untouched. It is a place where people work, and it is doing that."] },
    ],
    next: { label: "Plan your trip", to: "/getting-here" },
  },
  {
    slug: "reef-cuts",
    title: "Reef cuts: what to do in the first ten minutes",
    topic: "Reef",
    date: "2026-10-12",
    minutes: 4,
    by: "Lorna Espejon",
    photo: "reef-sun",
    alt: "Coral reef under clear water with sunlight falling through the surface",
    lead: "Sooner or later the reef signs your foot. Most cuts are small. All of them want to be clean.",
    body: [
      { h: "Out of the water, then wash", p: ["Tell your coach and get out. A cut that looks like nothing in the sea often looks different on the boat. We rinse it with plenty of clean water and wash it gently with soap.", "Coral leaves tiny pieces in the skin. They slow down healing and can lead to infection, so cleaning is the part that counts most."] },
      { h: "Then let someone look at it", p: ["Every boat has a first aid kit, and we cover the cut until you are on land. For anything deep, dirty, on the face or near a joint, we take you to a clinic, not to a bar with a lemon.", "See a doctor soon if the skin gets redder, warm or swollen, if you see red streaks or pus, or if you have a fever. This page is not medical advice. It is a reason to go and get some."] },
      { h: "How to get fewer of them", p: ["Fall flat and shallow, like a starfish. Never put your feet down to stop. Wear the booties. And do not surf a tide that is too low for you, which is the real cause of most of our plasters."] },
    ],
    next: { label: "Reef and safety rules", to: "/reef-and-safety" },
  },
  {
    slug: "sun-cream-and-coral",
    title: "Sun cream and coral, without the slogans",
    topic: "Reef",
    date: "2026-09-18",
    minutes: 4,
    by: "Tala Verano",
    photo: "sunscreen",
    alt: "Woman with a white tube of sun cream beside her face",
    lead: "“Reef safe” is printed on many tubes and defined by nobody. What we tell our guests instead.",
    body: [
      { h: "The word means less than you think", p: ["There is no agreed legal meaning for reef safe or reef friendly. Two filters, oxybenzone and octinoxate, get the most attention, because laboratory studies linked them to harm in corals. Some places have banned them for that reason.", "How much sun cream matters next to warmer seas, storms and dirty water is still debated. We think it is a small thing that is easy to do well."] },
      { h: "Cover first, cream second", p: ["The best sun cream is a rash guard. It never washes off, it does not get into your eyes, and it is included in every lesson. Add a hat for the boat and long shorts if you paddle a lot.", "For face, hands and the back of the knees, look for a mineral cream with zinc oxide or titanium dioxide, water resistant, and put it on 20 minutes before you get wet."] },
      { h: "Our small rule", p: ["Please do not spray sun cream on the pier. Half of it lands on the boards, and Ramil has to wash them."] },
    ],
    next: { label: "What to bring", to: "/journal/what-to-pack" },
  },
  {
    slug: "what-to-pack",
    title: "What to pack, and the four things you can leave",
    topic: "Travel",
    date: "2026-08-25",
    minutes: 4,
    by: "Ina Quijano",
    photo: "board-row",
    alt: "A row of longboards leaning in the shade of palm trees",
    lead: "You need less than you think and one thing you will forget. It is the dry bag.",
    body: [
      { h: "Bring", p: ["Two sets of swimwear, so one can dry. A long sleeved top if you have a favourite. Mineral sun cream, a hat, a light rain jacket, a dry bag for the boat, and cash in pesos, because machines on the island run out.", "Bring any medicine you need in its box, and your insurance papers on your phone and on paper."] },
      { h: "Leave at home", p: ["Your wetsuit: the water is around 28 degrees. Your wax: ours fits this temperature. Your hair dryer, because the power goes off sometimes. And your plan for every hour of the week, for the same reason."] },
      { h: "Bringing a board", p: ["The aircraft to Siargao are small, and airlines limit board length. Some allow only about six feet on these routes and only a few boards per flight. Read the baggage page of your airline before you book, and reserve the board early.", "If yours is longer, leave it. We have 40 boards and no feelings about which one you choose."] },
    ],
    next: { label: "How to get here", to: "/getting-here" },
  },
  {
    slug: "who-goes-first",
    title: "Who goes first? Manners in the lineup",
    topic: "Surf school",
    date: "2026-07-14",
    minutes: 4,
    by: "Dodong Paitan",
    photo: "hero-boards",
    alt: "Colourful surfboards on a bamboo rack above white sand",
    lead: "Surfing has few rules and long memories. These five will make you welcome nearly everywhere.",
    body: [
      { h: "The five", p: ["The surfer closest to the breaking part of the wave has the right of way. Do not take off in front of someone who is already riding. Paddle around the break, not through it. Hold on to your board, because behind you is a person. And if you made a mistake, say sorry. It works in all languages."] },
      { h: "Local waves have local people", p: ["At Cloud 9 there is an order, and you are at the end of it. That is not unfriendly. The surfers there were in the water before school every day of their lives.", "Sit wide, watch for twenty minutes, smile, and take the ones nobody wants. Someone will notice, and then someone will call you into one."] },
      { h: "With us", p: ["Our groups never sit on the main peak. If you see a coach do that, tell me, and I will talk with him."] },
    ],
    next: { label: "Cloud 9 in detail", to: "/breaks/cloud-9" },
  },
  {
    slug: "breakfast-after-surf",
    title: "Coconut, mango and the ten o'clock breakfast",
    topic: "Island",
    date: "2026-06-20",
    minutes: 3,
    by: "Lorna Espejon",
    photo: "mangoes",
    alt: "A heap of ripe yellow mangoes",
    lead: "Every session ends the same way. A short love letter to the plate that waits on the pier.",
    body: [
      { h: "First the coconut", p: ["You have been in salt water for two hours and you do not feel thirsty. You are. So before anybody may talk about their wave, everybody drinks a coconut. Then a big glass of water, because a coconut is a pleasure, not a plan."] },
      { h: "Then the mango", p: ["Philippine mangoes are small, yellow and sweet, and they do not need help from yoghurt. They are at their best in the hot, dry months. Outside those we use banana, pineapple or whatever came on the morning boat."] },
      { h: "Then the real breakfast", p: ["Garlic rice, an egg, and either dried fish or longganisa, a small sweet sausage. If garlic rice at ten in the morning sounds strange, wait until you have paddled for it.", "We cook without meat or without gluten when you tell us the day before."] },
    ],
    next: { label: "Stay at the house", to: "/stay" },
  },
];

export const articlePath = (a: { slug: string }) => `/journal/${a.slug}`;
export const articleBySlug = (slug: string | undefined) => articles.find((a) => a.slug === slug);

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export const longDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
};
