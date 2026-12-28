import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { legalPages } from "./data/legal";
import { CurrencyProvider } from "./lib/currency";
import { ArticlePage } from "./pages/Article";
import { BookPage } from "./pages/Book";
import { BreakPage } from "./pages/Break";
import { BreaksPage } from "./pages/Breaks";
import { CoachesPage } from "./pages/Coaches";
import { ContactPage } from "./pages/Contact";
import { FaqPage } from "./pages/Faq";
import { GettingHerePage } from "./pages/GettingHere";
import { GiftCardsPage } from "./pages/GiftCards";
import { Home } from "./pages/Home";
import { JournalPage } from "./pages/Journal";
import { LegalPage } from "./pages/Legal";
import { NotFound } from "./pages/NotFound";
import { PricesPage } from "./pages/Prices";
import { ProgramPage } from "./pages/Program";
import { ProgramsPage } from "./pages/Programs";
import { SafetyPage } from "./pages/Safety";
import { StayPage } from "./pages/Stay";
import { StoriesPage } from "./pages/Stories";
import { SurfReportPage } from "./pages/SurfReport";

export const App = () => (
  <CurrencyProvider>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="programs" element={<ProgramsPage />} />
        <Route path="programs/:slug" element={<ProgramPage />} />
        <Route path="breaks" element={<BreaksPage />} />
        <Route path="breaks/:slug" element={<BreakPage />} />
        <Route path="coaches" element={<CoachesPage />} />
        <Route path="stay" element={<StayPage />} />
        <Route path="surf-report" element={<SurfReportPage />} />
        <Route path="getting-here" element={<GettingHerePage />} />
        <Route path="prices" element={<PricesPage />} />
        <Route path="journal" element={<JournalPage />} />
        <Route path="journal/:slug" element={<ArticlePage />} />
        <Route path="stories" element={<StoriesPage />} />
        <Route path="gift-cards" element={<GiftCardsPage />} />
        <Route path="book" element={<BookPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="reef-and-safety" element={<SafetyPage />} />
        <Route path="contact" element={<ContactPage />} />
        {legalPages.map((doc) => (
          <Route key={doc.path} path={doc.path} element={<LegalPage doc={doc} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </CurrencyProvider>
);
