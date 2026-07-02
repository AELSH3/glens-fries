import { siteConfig } from "../data/siteConfig";
import poutineImg from "../assets/poutine-closeup.png";
import poutineTruckImg from "../assets/poutine-truck.png";

export default function FeaturedFood() {
  const { menu } = siteConfig;

  return (
    <section id="menu" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-10 sm:mb-14">
          <span className="inline-block text-brand-gold font-heading font-bold text-sm uppercase tracking-wider mb-2">
            Our Menu
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brand-blue mb-3">
            Glen's Menu
          </h2>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="h-px w-12 bg-brand-gold/40" />
            <span className="text-brand-gold text-xs font-heading font-bold uppercase tracking-widest">
              Fresh &amp; Tasty Since 1957
            </span>
            <span className="h-px w-12 bg-brand-gold/40" />
          </div>
        </div>

        {/* Featured poutine card */}
        <div className="mb-12 sm:mb-16 rounded-2xl overflow-hidden shadow-xl bg-brand-blue relative group">
          <div className="grid md:grid-cols-2">
            <div className="relative h-64 sm:h-80 md:h-full min-h-[300px]">
              <img
                src={poutineImg}
                alt="Close-up of Glen's classic poutine with golden fries, cheese curds, and rich gravy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-brand-gold text-brand-blue-dark text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                Most Popular
              </div>
            </div>
            <div className="p-8 sm:p-10 md:p-12 flex flex-col justify-center">
              <span className="text-brand-gold font-heading text-xs uppercase tracking-widest mb-3 font-bold">
                Customer Favourite
              </span>
              <h3 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4">
                Classic Poutine
              </h3>
              <p className="text-white/75 text-base sm:text-lg leading-relaxed mb-8">
                Golden fresh-cut fries smothered in rich gravy and topped with
                squeaky cheese curds — the Canadian classic done right.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { size: "Baby", price: "$9" },
                  { size: "Small", price: "$10" },
                  { size: "Medium", price: "$12" },
                  { size: "Large", price: "$17" },
                ].map((p, i) => (
                  <div
                    key={p.size}
                    className={`text-center rounded-xl py-3 px-2 border ${
                      i === 3
                        ? "bg-brand-gold/15 border-brand-gold/40"
                        : "bg-white/5 border-white/10"
                    }`}
                  >
                    <span className={`block text-xs uppercase tracking-wide mb-1 ${i === 3 ? "text-brand-gold" : "text-white/50"}`}>
                      {p.size}
                    </span>
                    <span className={`font-heading font-bold text-lg ${i === 3 ? "text-brand-gold" : "text-white"}`}>
                      {p.price}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Menu container */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Menu header strip */}
          <div className="bg-brand-blue px-6 sm:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-brand-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v4M12 2v4M16 2v4M5 6h14l-2 16H7L5 6z" />
              </svg>
              <span className="font-heading text-white font-bold text-lg">
                Full Menu
              </span>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="text-white/60 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                {menu.priceNote}
              </span>
              <span className="bg-brand-gold/20 text-brand-gold font-bold px-3 py-1 rounded-full">
                Cash Only
              </span>
            </div>
          </div>

          {/* Menu sections */}
          <div className="grid md:grid-cols-2">
            {menu.sections.map((section, sIdx) => (
              <div
                key={section.title}
                className={`px-6 sm:px-10 py-8 ${
                  sIdx < menu.sections.length - 1 || sIdx % 2 === 0
                    ? "border-b md:border-b-0 border-gray-100"
                    : ""
                } ${sIdx % 2 === 0 ? "md:border-r border-gray-100" : ""}`}
              >
                {/* Section title */}
                <div className="flex items-center gap-3 mb-6">
                  <h3 className="font-heading text-xl font-bold text-brand-blue">
                    {section.title}
                  </h3>
                  <span className="flex-1 h-px bg-brand-gold/20" />
                </div>
                {"description" in section && section.description && (
                  <p className="text-gray-400 text-xs mb-5 -mt-3">{section.description}</p>
                )}

                {/* Items */}
                <ul className="space-y-0 list-none m-0 p-0">
                  {section.items.map((item, i) => (
                    <li key={i} className="group py-2.5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-gray-800 text-[15px] font-medium">
                          {item.name}
                        </span>
                        <span className="flex-1 border-b border-dotted border-gray-300/60 min-w-[16px] translate-y-[-3px]" />
                        <span className="text-brand-blue font-heading font-bold text-[15px] whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>
                      {"note" in item && item.note && (
                        <span className="block text-gray-400 text-xs mt-0.5 pl-1">
                          {item.note}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Menu footer */}
          <div className="border-t border-gray-100 px-6 sm:px-10 py-4 bg-gray-50/50">
            <p className="text-center text-xs text-gray-400">
              Prices sourced from posted menu board. Subject to change.
            </p>
          </div>
        </div>

        {/* Photo accent */}
        <div className="mt-12 sm:mt-16 rounded-2xl overflow-hidden shadow-lg max-w-3xl mx-auto">
          <img
            src={poutineTruckImg}
            alt="A cup of Glen's poutine held up in front of the Glen's Chip Wagon food truck"
            className="w-full h-56 sm:h-72 object-cover"
          />
        </div>
      </div>
    </section>
  );
}
