import { createContext, useContext, useState, type ReactNode } from "react";

export type Currency = "PHP" | "USD";

/** One fixed example rate for the whole site, close to the market in December 2026. */
export const EXAMPLE_RATE = 64;

export const money = (pesos: number, currency: Currency = "PHP") =>
  currency === "PHP" ? `₱${pesos.toLocaleString("en-US")}` : `$${Math.round(pesos / EXAMPLE_RATE).toLocaleString("en-US")}`;

const Context = createContext<{ currency: Currency; setCurrency: (c: Currency) => void }>({ currency: "PHP", setCurrency: () => {} });

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("PHP");
  return <Context.Provider value={{ currency, setCurrency }}>{children}</Context.Provider>;
}

export const useCurrency = () => useContext(Context);
