"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "/about", label: "選ばれる理由" },
  { href: "/work", label: "業務案内" },
  { href: "/recruit", label: "求人募集" },
  { href: "/information", label: "会社概要" },
  { href: "/blog", label: "ブログ" },
  { href: "/contact", label: "お問い合わせ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(246,248,250,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(8px)" : "none",
          boxShadow: scrolled ? "0 1px 0 #D9E3E8" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 md:h-20 flex items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span
              className="text-lg md:text-xl font-bold tracking-widest"
              style={{ color: scrolled ? "#17212B" : "#fff", fontFamily: "Noto Sans JP, sans-serif" }}
            >
              FUKUTOSHI
            </span>
            <span
              className="text-[9px] tracking-[0.2em]"
              style={{ color: scrolled ? "#5F6F7A" : "rgba(255,255,255,0.7)" }}
            >
              株式会社FUKUTOSHI
            </span>
          </Link>

          {/* PC Nav */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs tracking-wider transition-colors duration-200 hover:opacity-60"
                style={{ color: scrolled ? "#17212B" : "#fff" }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href="tel:0337306161"
              className="flex items-center gap-1.5 text-xs"
              style={{ color: scrolled ? "#00A6D6" : "rgba(255,255,255,0.85)" }}
            >
              <Phone size={12} />
              03-3730-6161
            </a>
          </nav>

          {/* Hamburger */}
          <button
            className="md:hidden p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="メニュー"
          >
            {menuOpen ? (
              <X size={22} color={scrolled ? "#17212B" : "#fff"} />
            ) : (
              <Menu size={22} color={scrolled ? "#17212B" : "#fff"} />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col pt-16"
            style={{ background: "#0B1F2A" }}
          >
            <nav className="flex flex-col px-8 pt-10 space-y-6">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-base tracking-widest border-b pb-4 transition-opacity hover:opacity-60"
                  style={{ color: "rgba(255,255,255,0.85)", borderColor: "rgba(255,255,255,0.1)" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
              <a
                href="tel:0337306161"
                className="flex items-center gap-2 text-sm pt-2"
                style={{ color: "#00A6D6" }}
              >
                <Phone size={14} />
                03-3730-6161
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
