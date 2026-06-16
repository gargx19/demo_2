import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navLinks } from "../data/siteData";
import { fadeDown, staggerContainer } from "../lib/animations";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightMode, setLightMode] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", lightMode);
  }, [lightMode]);

  const navClass = ({ isActive }) =>
    `nav-link ${isActive ? "text-white after:w-full" : "text-white/68 after:w-0 hover:text-white"}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-white/10 bg-ink/72 shadow-glow backdrop-blur-2xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3" aria-label="demo 2 home">
          <span className="logo-orb flex h-11 w-11 items-center justify-center rounded-2xl border border-aqua/25 bg-aqua/10 font-black text-aqua shadow-glow transition-transform group-hover:scale-105">
            d2
          </span>
          <span className="text-xl font-black tracking-[0.02em] text-white">demo 2</span>
        </Link>

        <motion.div
          className="hidden items-center gap-4 xl:flex"
          variants={staggerContainer}
          initial="hidden"
          animate="show"
        >
          {navLinks.map((link) => (
            <motion.div key={link.href} variants={fadeDown}>
            <NavLink to={link.href} className={navClass}>
              {link.label}
            </NavLink>
            </motion.div>
          ))}
        </motion.div>

        <div className="hidden items-center gap-3 xl:flex">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setLightMode((current) => !current)}
            aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
          >
            {lightMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <Link to="/admission" className="btn-primary shine">
            Apply Now
          </Link>
          <Link to="/contact" className="btn-secondary">
            <CalendarCheck size={18} /> Book Free Counseling
          </Link>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setLightMode((current) => !current)}
            aria-label={lightMode ? "Switch to dark mode" : "Switch to light mode"}
          >
            {lightMode ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-ink/86 backdrop-blur-xl xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="ml-auto flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-white/[0.07] p-5"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 26, stiffness: 240 }}
            >
              <div className="flex items-center justify-between">
                <span className="text-xl font-black text-white">demo 2</span>
                <button type="button" className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                  <X size={22} />
                </button>
              </div>
              <motion.div className="mt-8 grid gap-2" variants={staggerContainer} initial="hidden" animate="show">
                {navLinks.map((link) => (
                  <motion.div key={link.href} variants={fadeDown}>
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      `rounded-2xl px-4 py-3 text-base font-semibold transition ${
                        isActive ? "bg-aqua/12 text-aqua" : "text-white/72 hover:bg-white/8 hover:text-white"
                      }`
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                  </motion.div>
                ))}
              </motion.div>
              <Link className="btn-primary shine mt-8 justify-center" to="/admission" onClick={() => setMenuOpen(false)}>
                Apply Now
              </Link>
              <Link className="btn-secondary mt-3 justify-center" to="/contact" onClick={() => setMenuOpen(false)}>
                <CalendarCheck size={18} /> Book Free Counseling
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
