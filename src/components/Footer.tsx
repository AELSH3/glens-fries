import { siteConfig } from "../data/siteConfig";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Hours & Location", href: "#hours" },
];

export default function Footer() {
  const { address, links } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-blue-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-7 h-7 text-brand-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v4M12 2v4M16 2v4M5 6h14l-2 16H7L5 6z" />
              </svg>
              <span className="font-heading font-bold text-xl text-white">
                {siteConfig.businessName}
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              {siteConfig.tagline}
            </p>
            <p className="text-white/50 text-xs leading-relaxed">
              Seasonal food truck serving the Kanata community.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-gold mb-4">
              Navigation
            </h4>
            <ul className="space-y-2 list-none p-0 m-0">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/70 hover:text-brand-gold text-sm transition-colors no-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-gold mb-4">
              Location
            </h4>
            <address className="not-italic text-white/70 text-sm space-y-1">
              <p>{address.street}</p>
              <p>
                {address.city}, {address.province}
              </p>
              <p>{address.postalCode}</p>
            </address>
            <p className="text-white/50 text-xs mt-3">{address.landmark}</p>
          </div>

          {/* Social & Links */}
          <div>
            <h4 className="font-heading font-bold text-sm uppercase tracking-wider text-brand-gold mb-4">
              Connect
            </h4>
            <div className="space-y-3">
              {/* @todo Replace with actual Facebook page URL */}
              <a
                href={links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 hover:text-brand-gold text-sm transition-colors no-underline"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </a>
              <a
                href={links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/70 hover:text-brand-gold text-sm transition-colors no-underline"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs">
            &copy; {year} {siteConfig.businessName}. All rights reserved.
          </p>
          <p className="text-white/30 text-xs">
            Website concept created for {siteConfig.businessName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
