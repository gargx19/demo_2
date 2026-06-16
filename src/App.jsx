import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import ExitIntentCTA from "./components/ExitIntentCTA";
import FloatingContact from "./components/FloatingContact";
import LoadingScreen from "./components/LoadingScreen";
import DemoPurposePopup from "./components/DemoPurposePopup";
import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import About from "./pages/About";
import Admission from "./pages/Admission";
import Batches from "./pages/Batches";
import Contact from "./pages/Contact";
import CourseDetail from "./pages/CourseDetail";
import Courses from "./pages/Courses";
import FAQ from "./pages/FAQ";
import Faculty from "./pages/Faculty";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import Results from "./pages/Results";
import Testimonials from "./pages/Testimonials";
import { pageTransition } from "./lib/animations";

function PageTransition({ children }) {
  return (
    <motion.main
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
      transition={pageTransition.transition}
    >
      {children}
    </motion.main>
  );
}

export default function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 850);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-ink text-white">
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
      <Navbar />
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:slug" element={<CourseDetail />} />
            <Route path="/results" element={<Results />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/batches" element={<Batches />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admission" element={<Admission />} />
            <Route path="/faq" element={<FAQ />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
      <Footer />
      <FloatingContact />
      <ExitIntentCTA />
      <ScrollToTop />
      <DemoPurposePopup active={!loading} />
    </div>
  );
}
