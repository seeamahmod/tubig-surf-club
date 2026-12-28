import type { PhotoName } from "./photos";

export type Story = { slug: string; name: string; from: string; quote: string; photo: PhotoName; alt: string; title: string; text: readonly string[]; program: string };

export const stories: readonly Story[] = [
  {
    slug: "mika",
    name: "Mika Santos",
    from: "Manila · Reef Progression, Oct 2026",
    quote: "I came for one lesson. Two weeks later I was paddling out at Quiksilver before breakfast.",
    photo: "portrait-mika",
    alt: "Mika Santos on the beach with a surfboard under her arm",
    title: "The two hour plan that took two weeks",
    text: [
      "Mika had a long weekend, one small bag and a single lesson booked for the Saturday. On Sunday she moved her flight. On Wednesday she moved it again.",
      "“What got me was the waiting,” she says. “You sit on the board, nothing happens, and you are completely fine with it. I had not been completely fine with nothing for years.”",
      "She joined Reef Progression in her second week. Maricel took her to Quiksilver on a small, glassy morning, sat beside her, and said only one word: now.",
    ],
    program: "reef-progression",
  },
  {
    slug: "daniel",
    name: "Daniel Price",
    from: "Melbourne · Cloud 9 Barrel Clinic, Sept 2026",
    quote: "They sent me home from Cloud 9 on day one. On day three I understood why, and got the wave of my life.",
    photo: "story-daniel",
    alt: "Daniel Price with wet hair and a black wetsuit top on the beach",
    title: "Told no, then told now",
    text: [
      "Daniel has surfed for twenty years and was not used to hearing no. On the first morning Dodong watched him at Quiksilver, looked at the swell, and pointed the boat back to the pier.",
      "“I was angry until lunch. Then he showed me the video. I was late on every single take off, and at Cloud 9 late means reef.”",
      "They worked on one thing for two days. On the third morning the tide was right, the wind was light, and Daniel was early.",
    ],
    program: "cloud-9-barrel-clinic",
  },
  {
    slug: "hanna",
    name: "Hanna Lindqvist",
    from: "Gothenburg · Wahine Week, May 2026",
    quote: "I was scared of the reef. Six days later I was the one telling new people how to fall.",
    photo: "story-paddle",
    alt: "Hanna Lindqvist laughs while paddling on her board in front of a small wave",
    title: "Learning to fall flat",
    text: [
      "Hanna is a strong swimmer who had never surfed over anything but sand. The night before her first session she looked up reef cuts on her phone, which nobody should do.",
      "“Maricel let me ask every stupid question. Then we practised falling for half an hour. Just falling, like starfish. After that the reef was only something pretty under the board.”",
      "On the last day a new group arrived on the pier. Hanna was already showing them the starfish.",
    ],
    program: "wahine-week",
  },
];
