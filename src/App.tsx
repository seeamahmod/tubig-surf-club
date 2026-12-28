import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { CurrencyProvider } from "./lib/currency";
import { Home } from "./pages/Home";

export const App = () => (
  <CurrencyProvider>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
      </Route>
    </Routes>
  </CurrencyProvider>
);
