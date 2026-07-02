import brandedHatImg from "../assets/branded-hat.png";

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-full h-full bg-brand-gold/10 rounded-2xl" />
            <img
              src={brandedHatImg}
              alt="Glen's Fries branded blue trucker hat with gold lettering reading 'Always Fresh Always Delicious'"
              className="relative rounded-2xl shadow-xl w-full object-cover"
            />
          </div>

          <div>
            <span className="inline-block text-brand-gold font-heading font-bold text-sm uppercase tracking-wider mb-2">
              Our Story
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brand-blue mb-6">
              A Kanata Neighbourhood Favourite
            </h2>

            <div className="space-y-4 text-gray-700 text-base sm:text-lg leading-relaxed">
              <p>
                Glen's Chip Wagon is a classic neighbourhood food truck serving
                Kanata with fresh, satisfying chip-wagon favourites. Known for
                crispy fries, flavourful gravy, squeaky cheese curds, generous
                portions, and welcoming service, Glen's is the kind of local
                spot customers return to year after year.
              </p>
              <p>
                Located at 8181 Campeau Drive near Canadian Tire, Glen's has
                become a beloved part of the Kanata community. Whether you're
                stopping by for a quick lunch, grabbing poutine after errands,
                or treating the family to chip-wagon classics, Glen's delivers
                the taste and experience that keeps locals coming back.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="bg-brand-cream rounded-xl px-5 py-3 border border-brand-gold/10">
                <span className="block font-heading font-bold text-brand-blue text-lg">
                  4.5 ★
                </span>
                <span className="text-gray-500 text-sm">Google Rating</span>
              </div>
              <div className="bg-brand-cream rounded-xl px-5 py-3 border border-brand-gold/10">
                <span className="block font-heading font-bold text-brand-blue text-lg">
                  460+
                </span>
                <span className="text-gray-500 text-sm">Reviews</span>
              </div>
              <div className="bg-brand-cream rounded-xl px-5 py-3 border border-brand-gold/10">
                <span className="block font-heading font-bold text-brand-blue text-lg">
                  Cash Only
                </span>
                <span className="text-gray-500 text-sm">Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
