"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "El Libro", href: "#el-libro" },
  { label: "Temas", href: "#temas" },
  { label: "El Autor", href: "#el-autor" },
  { label: "Reflexión", href: "#mensaje" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? "rgba(11,18,32,0.92)"
            : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(200,169,107,0.1)" : "none",
        }}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="site-container flex items-center justify-between py-5">
        {/* Logo */}
        <a
          href="#"
          className="font-display text-sm tracking-widest"
          style={{ color: "#C8A96B", letterSpacing: "0.3em", fontFamily: "'Cormorant Garamond', serif" }}
        >
          HIJO PRÓDIGO
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-inter text-xs tracking-widest transition-colors duration-300"
              style={{ color: "#B8BCC5", letterSpacing: "0.2em" }}
              onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#C8A96B")}
              onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#B8BCC5")}
            >
              {link.label.toUpperCase()}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a href="#descarga" className="btn-gold hidden lg:block" style={{ padding: "10px 24px", fontSize: "11px" }}>
          Obtener Libro
        </a>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2"
          style={{ color: "#C8A96B", background: "none", border: "none", cursor: "pointer" }}
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col items-center justify-center"
            style={{ background: "rgba(5,10,20,0.97)", backdropFilter: "blur(20px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="font-display text-center"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "clamp(28px, 6vw, 44px)",
                    fontWeight: 300,
                    color: "#F5F1E8",
                    letterSpacing: "0.05em",
                    textDecoration: "none",
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  onClick={() => setOpen(false)}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#C8A96B")}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#F5F1E8")}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#descarga"
                className="btn-gold-filled mt-4"
                style={{ fontSize: "13px" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                onClick={() => setOpen(false)}
              >
                Obtener Libro
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
