import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/eventData';

export function TestimonialsSection() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className="text-3xl text-[#C49112] sm:text-4xl"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            Client Stories
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#4B2410] sm:text-4xl lg:text-[42px]">
            Loved by Hosts &amp; Celebrants
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B2410]/75">
            Every celebration is a privilege. Here is what our clients say about working with Event
            By Koosvic from first concept to final candle glow.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {TESTIMONIALS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#4B2410]/10 bg-[#FAF7F2] p-7 transition-colors duration-200 hover:border-[#C49112]/40"
            >
              <div>
                <div
                  className="flex items-center gap-1"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#C49112] text-[#C49112]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-5 font-serif text-base leading-relaxed text-[#4B2410] sm:text-[17px]">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-7 border-t border-[#4B2410]/10 pt-4">
                <p className="font-semibold text-[#4B2410]">{review.name}</p>
                <p className="mt-0.5 text-xs text-[#6B3E26]">
                  {review.event} · {review.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
