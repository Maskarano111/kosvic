import { ArrowRight, MessageCircle } from 'lucide-react';
import { EVENT_IMAGES } from '../data/eventData';
import { buildDirectWhatsAppUrl } from '../utils/booking';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onExploreServices: () => void;
}

export function HeroSection({ onExploreServices }: HeroSectionProps) {
  const whatsAppUrl = buildDirectWhatsAppUrl(
    'Hello Event By Koosvic! I would love to inquire about styling an upcoming event.'
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAF7F2] pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Editorial Typography & CTAs */}
          <div className="reveal-up flex flex-col justify-center lg:col-span-7 lg:py-8">
            <p className="mb-3 text-sm font-medium tracking-wide text-[#9E730B]">
              Luxury Event Design &amp; Styling · Accra, Ghana
            </p>

            <p
              className="mb-1 text-3xl text-[#C49112] sm:text-4xl lg:text-[44px]"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              Make Your Next Event
            </p>

            <h1 className="font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-[#4B2410] sm:text-5xl lg:text-[58px]">
              Unforgettable{' '}
              <span
                className="inline-block px-1 font-normal text-[#C49112]"
                style={{ fontFamily: 'var(--font-script)', fontSize: '1.15em', lineHeight: 0.9 }}
              >
                with
              </span>{' '}
              Koosvic!
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4B2410]/80 sm:text-lg">
              From candlelit wedding pavilions and sculptural organic balloon installations to
              black-tie corporate galas, christenings, and bespoke fresh florals—we craft warm,
              unforgettable spaces down to the very last taper candle.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#4B2410] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#C49112] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49112]"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#4B2410]/30 bg-white/70 px-7 py-3.5 text-sm font-semibold text-[#4B2410] transition-all duration-200 hover:border-[#C49112] hover:bg-[#C49112]/10 hover:text-[#4B2410] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49112]"
              >
                <MessageCircle className="h-4 w-4 text-[#C49112]" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>

          {/* Right Column: Tall Arched Luxury Event Photography */}
          <div className="reveal-up relative mx-auto w-full max-w-md lg:col-span-5 lg:mx-0 lg:max-w-none">
            {/* Decorative outer gold hairline arch */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 rounded-t-full rounded-b-2xl border border-[#C49112]/40 sm:-inset-3.5"
            />

            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-xl bg-[#4B2410] shadow-xl lg:h-full lg:min-h-[520px] lg:aspect-auto">
              <ImageWithFallback
                src={EVENT_IMAGES.heroBanquet}
                alt="Luxury evening banquet table setup with warm candlelight, fairy lights, floral centerpieces, and gold charger plates"
                loading="eager"
                fallbackTitle="Event By Koosvic"
                containerClassName="h-full w-full"
                className="transition-transform duration-700 ease-out hover:scale-105"
              />
              {/* Subtle lower scrim for visual depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2C1509]/55 via-[#2C1509]/15 to-transparent"
              />
            </div>

            {/* Subtle Floating Stationery Crest Badge */}
            <div className="absolute -bottom-4 left-4 rounded-xl border border-[#C49112]/35 bg-white px-5 py-3 shadow-md sm:-left-6 sm:bottom-8">
              <p className="font-serif text-sm font-semibold tracking-wide text-[#4B2410]">
                Premium Event Styling
              </p>
              <p className="mt-0.5 text-xs text-[#6B3E26]">
                Bespoke Florals · Candlelit Banquets
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Credentials Strip Below Hero Split */}
        <div className="mt-12 border-y border-[#4B2410]/12 py-5 sm:mt-14">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[#4B2410]/80 sm:justify-between">
            <div className="flex items-center gap-2.5">
              <span className="font-serif text-lg font-semibold text-[#4B2410] tabular-nums">
                250+
              </span>
              <span>Bespoke Celebrations Styled</span>
            </div>
            <span aria-hidden="true" className="hidden text-[#C49112] md:inline">
              ·
            </span>
            <div className="flex items-center gap-2.5">
              <span className="font-serif text-lg font-semibold text-[#4B2410]">
                6 Signature Disciplines
              </span>
              <span>Weddings to Corporate Galas</span>
            </div>
            <span aria-hidden="true" className="hidden text-[#C49112] md:inline">
              ·
            </span>
            <div className="flex items-center gap-2.5">
              <span className="font-serif text-lg font-semibold text-[#4B2410]">
                White-Glove Execution
              </span>
              <span>On-Time Setup &amp; Teardown</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
