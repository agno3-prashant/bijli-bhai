import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ScrollToTop } from "./components/layout/ScrollToTop";
import { LanguageProvider } from "./lib/i18n";
import HomePage from "./pages/solar/HomePage";

const ProductsPage = lazy(() => import("./pages/solar/CatalogPages").then((m) => ({ default: m.ProductsPage })));
const ProductPage = lazy(() => import("./pages/solar/CatalogPages").then((m) => ({ default: m.ProductPage })));
const SolutionsPage = lazy(() => import("./pages/solar/CatalogPages").then((m) => ({ default: m.SolutionsPage })));
const SolutionPage = lazy(() => import("./pages/solar/CatalogPages").then((m) => ({ default: m.SolutionPage })));
const AboutPage = lazy(() => import("./pages/solar/InfoPages").then((m) => ({ default: m.AboutPage })));
const CalculatorPage = lazy(() => import("./pages/solar/InfoPages").then((m) => ({ default: m.CalculatorPage })));
const ContactPage = lazy(() => import("./pages/solar/InfoPages").then((m) => ({ default: m.ContactPage })));
const FaqPage = lazy(() => import("./pages/solar/InfoPages").then((m) => ({ default: m.FaqPage })));
const InsurancePage = lazy(() => import("./pages/solar/InfoPages").then((m) => ({ default: m.InsurancePage })));
const PrivacyPage = lazy(() => import("./pages/solar/InfoPages").then((m) => ({ default: m.PrivacyPage })));
const ProjectsPage = lazy(() => import("./pages/solar/InfoPages").then((m) => ({ default: m.ProjectsPage })));
const SubsidyPage = lazy(() => import("./pages/solar/InfoPages").then((m) => ({ default: m.SubsidyPage })));
const TermsPage = lazy(() => import("./pages/solar/InfoPages").then((m) => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() => import("./pages/solar/InfoPages").then((m) => ({ default: m.NotFoundPage })));
const BusinessDemo = lazy(() => import("./pages/solar/BusinessDemo"));

const routerBasename =
  import.meta.env.BASE_URL === "/" ? undefined : import.meta.env.BASE_URL.replace(/\/$/, "");

const App = () => (
  <LanguageProvider>
    <BrowserRouter basename={routerBasename}>
      <ScrollToTop />
      <Suspense fallback={<p className="px-4 py-16 font-sans text-sm text-[#14251C]">Loading…</p>}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:slug" element={<ProductPage />} />
        <Route path="/solar-solutions" element={<SolutionsPage />} />
        <Route path="/solar-solutions/:slug" element={<SolutionPage />} />
        <Route path="/solar-calculator" element={<CalculatorPage />} />
        <Route path="/solar-subsidy" element={<SubsidyPage />} />
        <Route path="/solar-insurance" element={<InsurancePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/privacy-policy" element={<PrivacyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />
        <Route path="/business-demo" element={<BusinessDemo />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </Suspense>
    </BrowserRouter>
  </LanguageProvider>
);

export default App;
