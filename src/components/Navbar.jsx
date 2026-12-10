import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { getWhatsAppHref } from "../utils/whatsapp";
import logoWhite from "../assets/logo-white.png";
import logoNavy from "../assets/logo-navy.png";
import CalculatorsMegaMenu from "./calculators/CalculatorsMegaMenu";
import {
  CALCULATORS_PATH,
  calculatorCategories,
  calculatorPath,
  calculatorsInCategory,
} from "../data/calculators";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: CALCULATORS_PATH, label: "Calculators", mega: true },
  { to: "/insights", label: "Insights" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileCalcOpen, setMobileCalcOpen] = useState(false);
  const closeTimer = useRef(null);
  const location = useLocation();

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMegaSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 180);
  };
  const closeMega = () => {
    clearTimeout(closeTimer.current);
    setMegaOpen(false);
  };

  // Escape closes the calculators menu.
  useEffect(() => {
    if (!megaOpen) return undefined;
    const onKey = (e) => e.key === "Escape" && setMegaOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const iconButtonClass = scrolled ? "text-forest" : "text-paper";
  const headerBgClass = scrolled
    ? "bg-white/90 shadow-[0_8px_30px_-12px_rgba(10,42,120,0.25)] backdrop-blur-md border-b border-forest/10"
    : "bg-transparent";

  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
    setMobileCalcOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBgClass} ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="relative block shrink-0 h-10 md:h-12 w-[230px] md:w-[270px] lg:w-[250px] xl:w-[290px]"
          aria-label="Akhtar Law & Associates, home"
        >
          {/* White logo over the dark hero, navy logo once the bar turns light. */}
          <img
            src={logoWhite}
            alt="Akhtar Law & Associates"
            width="1120"
            height="180"
            className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500 ${
              scrolled ? "opacity-0" : "opacity-100"
            }`}
          />
          <img
            src={logoNavy}
            alt=""
            aria-hidden="true"
            width="1120"
            height="180"
            className={`absolute inset-0 h-full w-full object-contain object-left transition-opacity duration-500 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {/* center pill: navy gradient with a fine gold stroke */}
        <div className="hidden lg:flex items-center gap-0.5 bg-navy-gradient border border-lime/40 rounded-full px-1.5 py-1.5 shadow-navy">
          {links.map((l) =>
            l.mega ? (
              <div
                key={l.to}
                className="relative"
                onMouseEnter={openMega}
                onMouseLeave={closeMegaSoon}
                onFocus={openMega}
                onBlur={closeMegaSoon}
              >
                <NavLink
                  to={l.to}
                  aria-haspopup="true"
                  aria-expanded={megaOpen}
                  aria-controls="calculators-menu"
                  onClick={closeMega}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1 font-mono text-[12.5px] tracking-wide uppercase px-2.5 xl:px-4 py-2 rounded-full transition-colors ${
                      isActive
                        ? "bg-gold-gradient text-ink font-semibold"
                        : megaOpen
                          ? "text-lime"
                          : "text-paper/90 hover:text-lime"
                    }`
                  }
                >
                  {l.label}
                  <FiChevronDown
                    size={13}
                    className={`transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </NavLink>
              </div>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `font-mono text-[12.5px] tracking-wide uppercase px-2.5 xl:px-4 py-2 rounded-full transition-colors ${
                    isActive
                      ? "bg-gold-gradient text-ink font-semibold"
                      : "text-paper/90 hover:text-lime"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ),
          )}
        </div>

        {/* CTA at the end of the bar */}
        <div className="hidden lg:flex items-center btn-gold rounded-full font-mono text-[13px] font-semibold uppercase shrink-0 overflow-hidden">
          {/* <a
            href="tel:03007535050"
            aria-label="Call 0300-7535050"
            className="flex items-center gap-2 pl-4 pr-3 py-2.5 hover:bg-paper transition-colors duration-300"
          >
            <FiPhoneCall size={15} /> Call
          </a> */}
          <a
            href={getWhatsAppHref()}
            target="_blank"
            rel="noreferrer"
            aria-label="Get legal service now on WhatsApp"
            className="flex items-center gap-2 px-4 py-2.5"
          >
            <FaWhatsapp size={16} />
            <span className="hidden xl:inline">Get Legal Service Now!</span>
            <span className="xl:hidden">Consult Now</span>
          </a>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className={`lg:hidden ${iconButtonClass} focus:outline-none focus-visible:ring-2 focus-visible:ring-lime rounded`}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </nav>

      <AnimatePresence>
        {megaOpen && (
          <CalculatorsMegaMenu
            id="calculators-menu"
            onMouseEnter={openMega}
            onMouseLeave={closeMegaSoon}
            onNavigate={closeMega}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden bg-navy-gradient border-t border-lime/20 shadow-navy"
          >
            <div className="flex max-h-[calc(100vh-72px)] flex-col gap-1 overflow-y-auto px-6 py-6">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                >
                  {l.mega ? (
                    <div className="border-b border-white/10">
                      <button
                        type="button"
                        onClick={() => setMobileCalcOpen((v) => !v)}
                        aria-expanded={mobileCalcOpen}
                        className="flex w-full items-center justify-between py-3 font-display text-2xl text-paper"
                      >
                        {l.label}
                        <FiChevronDown
                          size={22}
                          className={`text-lime transition-transform duration-300 ${mobileCalcOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileCalcOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-5 pb-5 pt-1">
                              <Link
                                to={CALCULATORS_PATH}
                                className="inline-flex rounded-full bg-gold-gradient px-4 py-2 text-sm font-semibold text-ink"
                              >
                                View all calculators
                              </Link>
                              {calculatorCategories.map((cat) => (
                                <div key={cat.id}>
                                  <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-lime">
                                    {cat.label}
                                  </p>
                                  <ul className="space-y-0.5">
                                    {calculatorsInCategory(cat.id).map((c) => (
                                      <li key={c.slug}>
                                        <Link
                                          to={calculatorPath(c.slug)}
                                          className="block py-1.5 text-[15px] text-paper/85 hover:text-lime"
                                        >
                                          {c.name}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                  <NavLink
                    to={l.to}
                    className={({ isActive }) =>
                      `block py-3 font-display text-2xl border-b border-white/10 ${
                        isActive ? "text-lime" : "text-paper"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                  )}
                </motion.div>
              ))}
              {/* <a
                href="tel:03007535050"
                className="mt-5 flex items-center justify-center gap-2 bg-gold-gradient text-ink px-4 py-3 rounded-full font-mono text-sm font-semibold"
              >
                <FiPhoneCall size={16} /> Call 0300-7535050
              </a> */}
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex items-center justify-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full font-mono text-sm font-semibold"
              >
                <FaWhatsapp size={18} /> Message on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}