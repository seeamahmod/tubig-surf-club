import { BusIcon, PlaneIcon, ShipIcon } from "./icons";

const icons = { bus: BusIcon, plane: PlaneIcon, ship: ShipIcon };
export type IconName = keyof typeof icons;

export function TravelIcon({ name, size = 20 }: { name: IconName; size?: number }) {
  const Icon = icons[name];
  return <Icon size={size} />;
}
