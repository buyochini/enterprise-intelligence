"use client";

import { useState, useEffect } from "react";

const navItems = [
  { label: "Data Centre", href: "#datacentre" },
  { label: "Analytics", href: "#analytics" },
  { label: "Logistics", href: "#logistics" },
  { label: "Trade", href: "#trade" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-lg transition-colors duration-300 ${
              scrolled ? "bg-primary" : "bg-white/10"
            }`}
          >
            <svg
              className="h-5 w-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
              />
            </svg>
          </div>
          <span
            className={`text-lg font-semibold tracking-tight transition-colors duration-300 ${
              scrolled ? "text-primary" : "text-white"
            }`}
          >
            Enterprise<span className="text-accent-light font-light">IQ</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-muted hover:text-primary hover:bg-surface"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#cta"
            className={`ml-4 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
              scrolled
                ? "bg-primary text-white hover:bg-primary-light shadow-lg shadow-primary/20"
                : "bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm border border-white/30"
            }`}
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`md:hidden rounded-lg p-2 transition-colors ${
            scrolled ? "text-primary" : "text-white"
          }`}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-6 mt-2 rounded-2xl bg-white/95 backdrop-blur-xl p-4 shadow-xl border border-border">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-foreground hover:bg-surface transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#cta"
            onClick={() => setMobileOpen(false)}
            className="mt-2 block rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}
