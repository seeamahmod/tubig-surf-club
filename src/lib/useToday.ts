import { useEffect, useState } from "react";

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Tomorrow and one year ahead as yyyy-mm-dd. Empty on the server and in the first render, so the HTML matches. */
export function useBookingDates() {
  const [dates, setDates] = useState({ min: "", max: "" });
  useEffect(() => {
    const day = new Date();
    day.setDate(day.getDate() + 1);
    const min = iso(day);
    day.setFullYear(day.getFullYear() + 1);
    setDates({ min, max: iso(day) });
  }, []);
  return dates;
}
