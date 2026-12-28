import type { IconName } from "../components/TravelIcon";

export type Leg = { icon: IconName; title: string; time: string; text: string };
export type Route = { id: string; from: string; short: string; legs: readonly Leg[]; tip: string };

const van: Leg = { icon: "bus", title: "Van to General Luna", time: "about 45 min", text: "Shared vans wait at the arrivals door and cost around ₱300 a seat. We can also pick you up." };

/** Checked in December 2026. */
export const routes: readonly Route[] = [
  {
    id: "manila",
    from: "Manila",
    short: "No direct flight when we last checked, so go through Clark or Cebu.",
    legs: [
      { icon: "bus", title: "Bus or van to Clark Airport", time: "2 to 3 hours", text: "Clark lies north of Manila. Leave a wide margin for traffic. Or fly from Manila to Cebu instead and connect there." },
      { icon: "plane", title: "Clark (CRK) to Siargao (IAO)", time: "about 2 h 20", text: "Flown with small propeller aircraft. Cebu Pacific's Cebgo and Sunlight Air listed this route in 2026." },
      van,
    ],
    tip: "Coming from abroad to Manila? A connection through Cebu usually saves you the road to Clark.",
  },
  {
    id: "cebu",
    from: "Cebu",
    short: "The best connected way in, with several flights a day.",
    legs: [
      { icon: "plane", title: "Cebu (CEB) to Siargao (IAO)", time: "about 1 hour", text: "Cebgo, Philippine Airlines and Sunlight Air listed this route in 2026. Sit on the left if you can." },
      van,
    ],
    tip: "Morning flights are less often late, because the weather builds up in the afternoon.",
  },
  {
    id: "davao",
    from: "Davao",
    short: "One airline, a little over an hour in the air.",
    legs: [
      { icon: "plane", title: "Davao (DVO) to Siargao (IAO)", time: "about 1 h 15", text: "Listed by Cebu Pacific in 2026, not every day of the year." },
      van,
    ],
    tip: "Handy if you want to add Mindanao to your trip.",
  },
  {
    id: "surigao",
    from: "Surigao by sea",
    short: "Slower, cheaper, and good for long boards.",
    legs: [
      { icon: "ship", title: "Ferry from Surigao City to Dapa", time: "1.5 to 4 hours", text: "Fast craft need about 1.5 to 2.5 hours, car ferries 3 to 4. Most boats leave in the morning. Fares were roughly ₱280 to ₱520." },
      { icon: "bus", title: "Dapa to General Luna", time: "about 40 min", text: "Tricycles and vans wait at the port. Agree on the price first, around ₱300 for a tricycle." },
    ],
    tip: "Boats stop when the coast guard says so. Keep one spare day before a long flight home.",
  },
];

export const travelNotes: readonly { title: string; text: string }[] = [
  { title: "Fees", text: "We found no tourist fee for the whole island as of late 2026. Some lagoons, islands and the Cloud 9 area collect small amounts on the spot. Airports and ports may add a terminal fee." },
  { title: "Entry", text: "Everyone who arrives from abroad registers on the government's eTravel page shortly before the flight. It is free. If a website asks you for money, it is not the right one." },
  { title: "Boards", text: "Small aircraft, short boards. Some airlines stop at about six feet on this route. Check before you pack." },
  { title: "Cash", text: "There are machines in General Luna, and they run empty at weekends. Bring enough pesos for the first two days." },
];
