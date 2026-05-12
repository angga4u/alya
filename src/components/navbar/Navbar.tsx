"use client";

import { useState, useEffect } from "react";

const navItems = [
  { label: "Beranda", href: "#beranda", emoji: "🏠" },
  { label: "About", href: "#about", emoji: "✨" },
  { label: "Pesan", href: "#pesan", emoji: "💌" },
  { label: "Galeri", href: "#galeri", emoji: "📸" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("beranda");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ["beranda", "about", "pesan", "galeri"];
      for (const id of sections.reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-lg shadow-pink-200/50"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNav("#beranda")}
            className="flex items-center gap-2 group"
          >
            <span className="text-2xl animate-heartbeat">🌸</span>
            <div className="hidden sm:block">
              <span
                className="font-display text-xl bg-gradient-to-r from-pink-500 to-pink-300 bg-clip-text text-transparent group-hover:from-pink-600 group-hover:to-pink-400 transition-all"
              >
                Alya Hana
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const isActive = active === item.href.replace("#", "");
              return (
                <button
                  key={item.href}
                  onClick={() => handleNav(item.href)}
                  className={`relative px-4 py-2 rounded-full font-cute font-700 text-sm transition-all duration-300 group ${
                    isActive
                      ? "bg-gradient-to-r from-pink-400 to-pink-300 text-white shadow-md shadow-pink-300/50"
                      : "text-pink-600 hover:text-pink-700 hover:bg-pink-50"
                  }`}
                >
                  <span className="mr-1">{item.emoji}</span>
                  {item.label}
                  {!isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-pink-400 rounded-full group-hover:w-4/5 transition-all duration-300" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Sparkle decoration */}
          <div className="hidden md:flex items-center gap-1 text-pink-300 text-lg">
            <span className="animate-sparkle">✨</span>
            <span className="animate-sparkle" style={{ animationDelay: "0.5s" }}>💕</span>
            <span className="animate-sparkle" style={{ animationDelay: "1s" }}>✨</span>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2 rounded-xl bg-pink-100 hover:bg-pink-200 transition-colors"
          >
            <span className={`block w-6 h-0.5 bg-pink-500 rounded-full transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-pink-500 rounded-full transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-pink-500 rounded-full transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-white/95 backdrop-blur-md border-t border-pink-100 px-4 py-4 flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = active === item.href.replace("#", "");
              return (
                <button
                  key={item.href}
                  onClick={() => handleNav(item.href)}
                  className={`w-full text-left px-4 py-3 rounded-2xl font-cute font-bold text-sm transition-all ${
                    isActive
                      ? "bg-gradient-to-r from-pink-400 to-pink-300 text-white"
                      : "text-pink-600 hover:bg-pink-50"
                  }`}
                >
                  <span className="mr-2">{item.emoji}</span>
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
