import type { Question } from "../components/Accordion";

/** Shown on the home page, in the order of the design. */
export const homeFaq: readonly Question[] = [
  { q: "When is the best season to surf in Siargao?", a: "August to November brings the strongest swell to Cloud 9. December to April is smaller and friendlier for beginners." },
  { q: "Is surfing on a reef safe for beginners?", a: "It can be, with the right tide and someone next to you. We teach on the soft inside at Jacking Horse once there is enough water over the reef, everybody wears booties, and the first thing you learn is how to fall flat. A reef can still cut you, so we never call it risk free." },
  { q: "How do I get to Siargao from Manila?", a: "When we last checked, in late 2026, no airline flew direct from Manila. You fly from Clark, or connect in Cebu, to Sayak Airport (IAO). From there it is about 45 minutes by van to General Luna. Routes change often, so look at the airline pages before you plan." },
  { q: "Do I need travel insurance?", a: "Yes, please. Choose a policy that names surfing and covers medical transport off the island, because larger hospitals are on the mainland. We ask for the policy name when you arrive." },
  { q: "Can kids join a lesson?", a: "From 8 years, if they can swim 25 metres alone. Grom Mornings has one coach for two children, and a parent stays on the boat or on the boardwalk." },
];

export const faqGroups: readonly { title: string; items: readonly Question[] }[] = [
  { title: "Before you fly", items: homeFaq },
  {
    title: "Lessons and levels",
    items: [
      { q: "I have never surfed. Where do I start?", a: "With Learn to Surf, three mornings in a row. If you only have one free day, take a single lesson. We take its price off a program that starts in the same week." },
      { q: "How well do I need to swim?", a: "50 metres without stopping for adults, 25 metres for children, and calm in water where you cannot stand. If you are not sure, tell us. We can test it together in calm water first." },
      { q: "What time are the lessons?", a: "It depends on the tide, not on the clock. Most sessions leave the General Luna pier around 06:15 and are back by 10:00. Your coach sends the exact time the night before." },
      { q: "How many people are in a group?", a: "Three surfers for one coach at most, two for one on Surf + Stay, Grom Mornings and the Barrel Clinic." },
    ],
  },
  {
    title: "Weather and changes",
    items: [
      { q: "What happens if there are no waves?", a: "We look for another break first. If the whole island is flat or the sea is not safe, you get a new date or your money for that session back." },
      { q: "Can I cancel?", a: "Up to 7 days before you start, we return the ₱1,000 deposit. After that it stays with us, but you can move your dates once for free." },
      { q: "What about typhoons?", a: "They can happen, most often in the second half of the year. We follow PAGASA, the national weather agency, and stop all boats when the coast guard does. Nobody pays for a day we cancel." },
    ],
  },
  {
    title: "Money and extras",
    items: [
      { q: "How do I pay?", a: "A ₱1,000 deposit per person holds your spot, the rest is paid on the island. This website is a concept, so it never asks for a card." },
      { q: "Is there a tourist fee?", a: "We know of no fee for the whole island as of late 2026. Some lagoons, islands and the Cloud 9 boardwalk collect small amounts on the spot, so keep some cash in pesos." },
      { q: "Can I bring my own board?", a: "Of course. Flights to the island use small aircraft, so check the board length your airline accepts before you pack. We can store it on the rack for free." },
    ],
  },
];
