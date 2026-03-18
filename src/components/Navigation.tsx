"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import LogoGrid from "./LogoGrid";

const navLinks = [
  { href: "#how", label: "How It Works" },
  { href: "#services", label: "Services" },
  { href: "#industries", label: "Industries" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy/[0.97] backdrop-blur-md shadow-[0_2px_30px_rgba(0,0,0,0.12)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between px-5 md:px-10 py-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <LogoGrid size={10} gap={3} animated={true} stagger={0.15} />
          <span className="font-body text-lg font-medium text-white tracking-wide">clingstone</span>
        </a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 hover:text-white relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-green after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#how"
            className="px-5 py-2.5 bg-green text-white text-sm font-semibold rounded-md hover:bg-green-light transition-all duration-300"
          >
            Get Started
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-white p-1"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
        <div
          className={`absolute top-0 right-0 w-72 h-full bg-navy shadow-[-10px_0_40px_rgba(0,0,0,0.3)] p-8 pt-20 flex flex-col gap-1 transition-transform duration-400 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            className="absolute top-5 right-5 text-white text-2xl"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-white/70 hover:text-white py-3 border-b border-white/[0.08] text-base font-medium"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#how"
            onClick={() => setMobileOpen(false)}
            className="mt-4 px-5 py-3 bg-green text-white text-sm font-semibold rounded-md text-center hover:bg-green-light transition-colors"
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}
