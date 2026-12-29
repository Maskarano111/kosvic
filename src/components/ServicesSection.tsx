import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceName } from '../data/eventData';
import { ImageWithFallback } from './ImageWithFallback';

interface ServicesSectionProps {
  onSelectService: (service: ServiceName) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p
            className="text-3xl text-[#C49112] sm:text-4xl"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            Curated Craftsmanship
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#4B2410] sm:text-4xl lg:text-[42px]">
            Our Signature Event Services
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4B2410]/75">
            Every celebration is designed from scratch around your palette, venue architecture, and
            guest experience. Select any discipline below to pre-fill your quote inquiry.
          </p>
        </div>

        {/* Interactive 3-Column Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#4B2410]/10 bg-[#FAF7F2] p-4 transition-all duration-300 hover:border-[#C49112]/45 hover:shadow-lg"
            >
              {/* Signature Arched Photo Frame */}
              <div className="relative overflow-hidden rounded-t-full rounded-b-lg bg-[#4B2410] aspect-[4/3]">
                <ImageWithFallback
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  containerClassName="h-full w-full"
                  className={`${service.imagePosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-105`}
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                <p className="text-xs font-medium tracking-wide text-[#9E730B]">
                  0{index + 1}. {service.subtitle}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#4B2410]">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4B2410]/75">
                  {service.description}
                </p>

                <div className="mt-6 pt-4 border-t border-[#4B2410]/10">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    aria-label={`Book This Service: ${service.title}`}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#4B2410] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#C49112] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49112]"
                  >
                    <span>Book This Service</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
