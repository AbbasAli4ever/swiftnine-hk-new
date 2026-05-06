"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = ["Demos", "About", "Blog", "Pages", "Contact"];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="w-full px-8 py-5 flex items-center justify-between relative z-50">
      {/* Logo */}
      <a href="#" className="flex items-center gap-2">
        <span
          className="text-white font-bold text-xl tracking-tight"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          Swift<span className="text-[#8F6FE2]">Nine</span>
        </span>
      </a>

      {/* Desktop Nav */}
      <ul className="hidden md:flex items-center gap-10">
        {navLinks.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase()}`}
              className="text-[14.4px] font-medium text-white/90 hover:text-white transition-colors duration-200"
              style={{ fontFamily: "Inter, sans-serif" }}
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <a
        href="#contact"
        className="hidden md:inline-flex items-center gap-2 bg-white text-[#12141d] text-[14px] font-semibold px-5 py-2.5 rounded-lg hover:bg-white/90 transition-colors duration-200"
        style={{ fontFamily: "Inter, sans-serif" }}
      >
        Get Started
      </a>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden text-white p-2"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#1a1b2e] border-t border-white/10 py-4 px-8 flex flex-col gap-4 md:hidden z-50">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-[14px] font-medium text-white/90 hover:text-white transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex w-fit items-center bg-white text-[#12141d] text-[14px] font-semibold px-5 py-2.5 rounded-lg hover:bg-white/90 transition-colors"
            onClick={() => setMobileOpen(false)}
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
}
