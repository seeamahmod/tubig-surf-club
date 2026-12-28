import type { PhotoName } from "./photos";

export type Room = { slug: string; name: string; sleeps: string; beds: string; night: number; week: number; photo: PhotoName; alt: string; text: string; has: readonly string[] };

const SURF_AND_STAY = 21500;

/** One house, four kinds of room. `night` is the room only. `week` is Surf + Stay per person: every step up in night price is added seven times. */
export const rooms: readonly Room[] = [
  { slug: "garden", name: "Garden Room", sleeps: "Sleeps 2", beds: "One double or two singles", night: 1500, week: SURF_AND_STAY, photo: "room-garden", alt: "Bright room with a yellow wall, white bed and palm leaves", text: "Ground floor, cool all day, and the door opens to the outside shower. This is the room inside the Surf + Stay price.", has: ["Fan and air conditioning", "Outside shower", "Board rack by the door"] },
  { slug: "palm", name: "Palm Room", sleeps: "Sleeps 2", beds: "One double", night: 2000, week: SURF_AND_STAY + 500 * 7, photo: "room-palm", alt: "Bed with linen sheets and open doors to a terrace with a palm tree", text: "First floor, with doors to a small terrace and one very photogenic palm. You hear the wind before you see it.", has: ["Air conditioning", "Private terrace", "Morning sun"] },
  { slug: "sea", name: "Sea Room", sleeps: "Sleeps 2", beds: "One large double", night: 2500, week: SURF_AND_STAY + 1000 * 7, photo: "room-sea", alt: "Bed under wide windows with a view over the sea", text: "The top corner. You can check the wind from your pillow, which is either very good or very bad for your sleep.", has: ["Air conditioning", "Windows on two sides", "Desk for one honest hour of work"] },
  { slug: "loft", name: "Family Loft", sleeps: "Sleeps 4", beds: "One double, two singles", night: 3500, week: SURF_AND_STAY, photo: "room-family", alt: "High room with a wooden ceiling, large bed and plants", text: "A high room under the roof for families or friends. With three or four people, Surf + Stay costs the same per person as the Garden Room.", has: ["Air conditioning", "Kitchen corner", "Two bathrooms on the same floor"] },
];
