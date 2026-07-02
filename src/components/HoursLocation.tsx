import { siteConfig } from "../data/siteConfig";

export default function HoursLocation() {
  const { address, hours, hoursDisclaimer, links } = siteConfig;

  return (
    <section id="hours" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-brand-gold font-heading font-bold text-sm uppercase tracking-wider mb-2">
            Visit Us
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brand-blue mb-4">
            Hours & Location
          </h2>
          <p className="text-gray-600 text-lg">
            {address.street}, {address.city}, {address.province}{" "}
            {address.postalCode}
          </p>
          <p className="text-gray-500 text-sm mt-1">{address.landmark}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Hours */}
          <div className="bg-brand-cream rounded-2xl p-6 sm:p-8 border border-brand-gold/10">
            <h3 className="font-heading text-xl font-bold text-brand-blue mb-6 flex items-center gap-3">
              <svg className="w-6 h-6 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Current Hours
            </h3>

            {/* @todo Update hours each season in siteConfig.ts */}
            <div className="space-y-0">
              {hours.map((h) => (
                <div
                  key={h.day}
                  className={`flex justify-between items-center py-3 border-b border-brand-gold/10 last:border-b-0 ${
                    h.closed ? "opacity-50" : ""
                  }`}
                >
                  <span className="font-medium text-brand-blue text-sm sm:text-base">
                    {h.day}
                  </span>
                  <span
                    className={`text-sm sm:text-base ${
                      h.closed
                        ? "text-brand-red font-medium"
                        : "text-gray-600"
                    }`}
                  >
                    {h.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-brand-gold/10 rounded-xl p-4 border border-brand-gold/20">
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed flex items-start gap-2">
                <svg className="w-4 h-4 text-brand-gold mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
                {hoursDisclaimer}
              </p>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 bg-brand-red/10 text-brand-red font-bold text-sm px-4 py-2 rounded-full">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Cash Only
            </div>
          </div>

          {/* Map */}
          <div className="space-y-4">
            <div className="bg-brand-cream rounded-2xl overflow-hidden border border-brand-gold/10 h-72 sm:h-80">
              {/* @todo Replace with actual Google Maps embed URL in siteConfig.ts */}
              <iframe
                src={links.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Glen's Chip Wagon location on Google Maps"
                className="rounded-2xl"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={links.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-center px-6 py-3 rounded-full transition-colors no-underline flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Open in Google Maps
              </a>

              {/* @todo Replace with actual Facebook page URL in siteConfig.ts */}
              <a
                href={links.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 bg-[#1877F2] hover:bg-[#1565C0] text-white font-bold text-center px-6 py-3 rounded-full transition-colors no-underline flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Check Updates on Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
