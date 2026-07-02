import { useState, useEffect } from "react";
import { siteConfig } from "../data/siteConfig";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Hours & Location", href: "#hours" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-blue/95 backdrop-blur-md shadow-lg"
          : "bg-brand-blue"
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a
            href="#home"
            className="flex items-center gap-2 text-white no-underline"
          >
            <svg className="w-8 h-8 sm:w-9 sm:h-9 text-brand-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 2v4M12 2v4M16 2v4M5 6h14l-2 16H7L5 6z" />
            </svg>
            <span className="font-heading font-bold text-lg sm:text-xl text-white">
              {siteConfig.businessName}
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-brand-gold px-3 py-2 rounded-lg text-sm font-medium transition-colors no-underline hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-3 bg-brand-gold hover:bg-brand-gold-light text-brand-blue-dark font-bold text-sm px-4 py-2 rounded-full transition-colors no-underline"
            >
              Get Directions
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-brand-blue-dark/98 backdrop-blur-md border-t border-white/10">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-white/90 hover:text-brand-gold hover:bg-white/5 px-4 py-3 rounded-lg text-base font-medium transition-colors no-underline"
              >
                {link.label}
              </a>
            ))}
            <a
              href={siteConfig.links.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="block mt-3 bg-brand-gold hover:bg-brand-gold-light text-brand-blue-dark font-bold text-center px-4 py-3 rounded-full transition-colors no-underline"
            >
              Get Directions
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
