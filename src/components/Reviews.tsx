import { siteConfig } from "../data/siteConfig";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-5 h-5 ${
            star <= Math.floor(rating)
              ? "text-brand-gold"
              : star - 0.5 <= rating
              ? "text-brand-gold"
              : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Reviews() {
  const { rating, totalReviews, testimonials } = siteConfig.reviews;

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-brand-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <span className="inline-block text-brand-gold font-heading font-bold text-sm uppercase tracking-wider mb-2">
            Testimonials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-brand-blue mb-4">
            What Customers Are Saying
          </h2>

          <div className="flex items-center justify-center gap-3 mb-3">
            <StarRating rating={rating} />
            <span className="font-heading font-bold text-brand-blue text-xl">
              {rating}
            </span>
          </div>
          <p className="text-gray-600 text-sm">
            {rating} stars from {totalReviews}+ Google reviews
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Rating and review count may change over time.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((review, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-md hover:shadow-lg transition-shadow duration-300 border border-brand-gold/10"
            >
              <div className="mb-4">
                <StarRating rating={5} />
              </div>
              <blockquote className="text-gray-700 text-sm sm:text-base leading-relaxed mb-5 italic">
                "{review.text}"
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-blue/10 rounded-full flex items-center justify-center">
                  <span className="text-brand-blue font-heading font-bold text-sm">
                    {review.author.charAt(0)}
                  </span>
                </div>
                <span className="text-brand-blue font-medium text-sm">
                  {review.author}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
