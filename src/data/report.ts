/** Invented numbers for one sample week. `low` is the minute of the first low tide. */
export const sampleWeek = [
  { day: "Mon", wave: 1.4, period: 11, wind: "Offshore, light", water: 28, low: 360, call: "Jacking Horse for lessons from 07:00. Cloud 9 is clean around mid tide." },
  { day: "Tue", wave: 1.7, period: 12, wind: "Offshore, light", water: 28, low: 410, call: "The set arrives. Good day for Stimpys, too much for first timers on the outside." },
  { day: "Wed", wave: 2.1, period: 13, wind: "Offshore, fresh", water: 28, low: 460, call: "Advanced only at Cloud 9. Beginners stay on the inside, late morning." },
  { day: "Thu", wave: 1.8, period: 12, wind: "Side shore", water: 28, low: 510, call: "Wind on the south side. We look at Pacifico before we decide." },
  { day: "Fri", wave: 1.3, period: 10, wind: "Side shore, light", water: 29, low: 560, call: "Easy morning. Daku for the progression group." },
  { day: "Sat", wave: 1.0, period: 9, wind: "Calm", water: 29, low: 610, call: "Small and friendly. Longboards and children." },
  { day: "Sun", wave: 0.9, period: 9, wind: "Calm", water: 29, low: 660, call: "Rest day for the coaches. The report is a hammock." },
] as const;
