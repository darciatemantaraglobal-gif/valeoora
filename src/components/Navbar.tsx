import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Pricelist", path: "/pricelist" },
  { label: "Tentang", path: "/about" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const location = useLocation();
  const navRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-background/90 backdrop-blur-xl shadow-[0_1px_0_0_hsl(var(--border)/0.5)] py-2"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-6 lg:px-10">
          <Link to="/" className="relative z-10 group flex items-center gap-3">
            <span className="text-xl md:text-2xl tracking-wide text-accent transition-colors duration-300 italic font-bold" style={{ fontFamily: "'CreatoDisplay', sans-serif", fontWeight: 700 }}>
              Valeoora
            </span>
            <span className="hidden sm:inline-block w-px h-5 bg-accent/40" />
            <span className="hidden sm:inline-block font-sans text-[10px] md:text-xs uppercase tracking-[0.3em] text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
              Art
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center">
            <div className="relative flex items-center gap-1">
              <AnimatePresence>
                {hoveredIndex !== null && (
                  <motion.div
                    className="absolute inset-y-0 rounded-full bg-accent/10"
                    layoutId="nav-pill"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: 1,
                      left: navRefs.current[hoveredIndex]?.offsetLeft ?? 0,
                      width: navRefs.current[hoveredIndex]?.offsetWidth ?? 0,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </AnimatePresence>

              {navItems.map((item, i) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    ref={el => { navRefs.current[i] = el; }}
                    to={item.path}
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`relative px-4 py-2 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors duration-300 rounded-full ${
                      isActive ? "text-accent" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="active-dot"
                        className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            <a
              href="https://wa.me/6285189186255"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-6 group flex items-center gap-1.5 px-5 py-2 border border-accent/30 rounded-full text-[10px] uppercase tracking-[0.25em] font-semibold text-accent transition-all duration-500 hover:bg-accent hover:text-accent-foreground hover:border-accent hover:shadow-[0_0_20px_hsl(var(--accent)/0.25)]"
            >
              Booking
              <ArrowUpRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden relative z-10 w-10 h-10 flex items-center justify-center text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait">
              {menuOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <X size={22} />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Menu size={22} />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.nav>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-2xl flex flex-col"
          >
            <div className="flex-1 flex flex-col items-start justify-center px-10 gap-2">
              {navItems.map((item, i) => {
                const isActive = location.pathname === item.path;
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ delay: i * 0.06, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link to={item.path} onClick={() => setMenuOpen(false)} className="group flex items-baseline gap-4">
                      <span className="text-[10px] font-sans text-muted-foreground tabular-nums">0{i + 1}</span>
                      <span className={`font-serif text-4xl md:text-5xl tracking-tight transition-colors duration-300 ${isActive ? "text-accent" : "text-foreground group-hover:text-accent"}`}>
                        {item.label}
                      </span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-accent" />}
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="px-10 pb-10 flex items-end justify-between"
            >
              <div className="flex flex-col gap-1">
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Hubungi kami</span>
                <span className="font-sans text-sm text-foreground">valeooraksa@gmail.com</span>
              </div>
              <a
                href="https://wa.me/6285189186255"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground text-[10px] uppercase tracking-[0.25em] font-semibold rounded-full transition-shadow duration-300 hover:shadow-[0_0_20px_hsl(var(--accent)/0.3)]"
              >
                Booking
                <ArrowUpRight size={12} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
