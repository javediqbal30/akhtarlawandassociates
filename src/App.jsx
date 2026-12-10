import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import LoadingScreen from "./components/LoadingScreen";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Insights from "./pages/Insights";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

// The Sanity Studio is large, so it is split into its own chunk and only
// downloaded when someone opens /studio.
const StudioPage = lazy(() => import("./pages/Studio"));

// Calculator formulas and content are only downloaded when a calculator page opens.
const CalculatorsPage = lazy(() => import("./pages/Calculators"));
const CalculatorPage = lazy(() => import("./pages/CalculatorPage"));

function PageLoading() {
  return <div className="min-h-screen bg-brand-top" aria-busy="true" />;
}
function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <Home />
            </PageWrapper>
          }
        />
        <Route
          path="/about"
          element={
            <PageWrapper>
              <About />
            </PageWrapper>
          }
        />
        <Route
          path="/services"
          element={
            <PageWrapper>
              <Services />
            </PageWrapper>
          }
        />
        <Route
          path="/services/:id"
          element={
            <PageWrapper>
              <ServiceDetail />
            </PageWrapper>
          }
        />
        <Route
          path="/tax-calculators"
          element={
            <PageWrapper>
              <Suspense fallback={<PageLoading />}>
                <CalculatorsPage />
              </Suspense>
            </PageWrapper>
          }
        />
        <Route
          path="/tax-calculators/:slug"
          element={
            <PageWrapper>
              <Suspense fallback={<PageLoading />}>
                <CalculatorPage />
              </Suspense>
            </PageWrapper>
          }
        />
        <Route
          path="/insights"
          element={
            <PageWrapper>
              <Insights />
            </PageWrapper>
          }
        />
        <Route
          path="/blog"
          element={
            <PageWrapper>
              <Blog />
            </PageWrapper>
          }
        />
        <Route
          path="/blog/:slug"
          element={
            <PageWrapper>
              <BlogPost />
            </PageWrapper>
          }
        />
        <Route
          path="/contact"
          element={
            <PageWrapper>
              <Contact />
            </PageWrapper>
          }
        />
        <Route
          path="*"
          element={
            <PageWrapper>
              <NotFound />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function SiteShell() {
  const { pathname } = useLocation();

  // /studio is the content editor: full screen, without the site header/footer.
  if (pathname === "/studio" || pathname.startsWith("/studio/")) {
    return (
      <Suspense
        fallback={
          <div className="h-screen flex items-center justify-center bg-ink font-mono text-sm uppercase tracking-[0.3em] text-sage">
            Loading studio...
          </div>
        }
      >
        <Routes>
          <Route path="/studio/*" element={<StudioPage />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <ScrollToTop />
      <Navbar />
      <main className="min-h-screen bg-paper">
        <AnimatedRoutes />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SiteShell />
    </BrowserRouter>
  );
}
