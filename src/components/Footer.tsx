import { MessageCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/eventData';
import { buildDirectWhatsAppUrl } from '../utils/booking';
import { BrandMark } from './BrandMark';

function InstagramIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden="true">
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21v-8.2h2.75l.42-3.2H13.5V7.55c0-.93.26-1.56 1.6-1.56h1.7V3.13c-.3-.04-1.3-.13-2.48-.13-2.46 0-4.14 1.5-4.14 4.25V9.6H7.4v3.2h2.78V21h3.32Z" />
    </svg>
  );
}

function TikTokIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
    </svg>
  );
}

export function Footer() {
  const whatsappPrimary = buildDirectWhatsAppUrl(
    'Hello Event By Koosvic! I would like to discuss styling my upcoming event.'
  );
  const whatsappSecondary = 'https://wa.me/233598857279';

  return (
    <footer id="contact" className="scroll-mt-20 bg-[#4B2410] text-[#FAF7F2]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark variant="light" className="h-11 w-11 shrink-0" />
              <span className="font-serif text-2xl font-semibold tracking-tight text-white">
                {CONTACT_INFO.brandName}
              </span>
            </div>

            <p
              className="mt-4 text-3xl text-[#DFB13B]"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              Make Your Next Event Unforgettable!
            </p>

            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#FAF7F2]/80">
              Bespoke wedding pavilions, sculptural balloon installations, milestone dinners, baby
              christenings, corporate galas, and fresh residential florals crafted with warmth and
              precision.
            </p>
          </div>

          {/* Direct Contact & WhatsApp */}
          <div className="lg:col-span-4">
            <h3 className="font-serif text-lg font-semibold text-[#DFB13B]">
              Speak With Our Stylists
            </h3>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${CONTACT_INFO.primaryPhoneTel}`}
                  className="inline-flex items-center gap-2 font-medium text-white tabular-nums transition-colors hover:text-[#DFB13B]"
                >
                  <Phone className="h-4 w-4 text-[#DFB13B]" aria-hidden="true" />
                  <span>{CONTACT_INFO.primaryPhoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <a
                  href={whatsappPrimary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#DFB13B] transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${CONTACT_INFO.secondaryPhoneTel}`}
                  className="inline-flex items-center gap-2 font-medium text-white tabular-nums transition-colors hover:text-[#DFB13B]"
                >
                  <Phone className="h-4 w-4 text-[#DFB13B]" aria-hidden="true" />
                  <span>{CONTACT_INFO.secondaryPhoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="text-white/30">
                  ·
                </span>
                <a
                  href={whatsappSecondary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#DFB13B] transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <p className="pt-1 text-xs text-[#FAF7F2]/70">{CONTACT_INFO.location}</p>
            </div>
          </div>

          {/* Navigation & Socials */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#DFB13B]">Follow Our Work</h3>
            <p className="mt-4 text-sm font-medium text-white">{CONTACT_INFO.socialHandle}</p>

            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://www.instagram.com/event_by_koosvic"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Event By Koosvic on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFB13B]/40 text-[#FAF7F2] transition-colors hover:border-[#DFB13B] hover:bg-[#C49112] hover:text-white focus-visible:outline-2 focus-visible:outline-[#DFB13B]"
              >
                <InstagramIcon />
              </a>
              <a
                href="https://www.tiktok.com/@event_by_koosvic"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Event By Koosvic on TikTok"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFB13B]/40 text-[#FAF7F2] transition-colors hover:border-[#DFB13B] hover:bg-[#C49112] hover:text-white focus-visible:outline-2 focus-visible:outline-[#DFB13B]"
              >
                <TikTokIcon />
              </a>
              <a
                href="https://www.facebook.com/event_by_koosvic"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Event By Koosvic on Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DFB13B]/40 text-[#FAF7F2] transition-colors hover:border-[#DFB13B] hover:bg-[#C49112] hover:text-white focus-visible:outline-2 focus-visible:outline-[#DFB13B]"
              >
                <FacebookIcon />
              </a>
            </div>

            <nav aria-label="Footer navigation" className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#FAF7F2]/75">
              <a href="#home" className="hover:text-[#DFB13B] transition-colors">Home</a>
              <a href="#services" className="hover:text-[#DFB13B] transition-colors">Services</a>
              <a href="#gallery" className="hover:text-[#DFB13B] transition-colors">Gallery</a>
              <a href="#reviews" className="hover:text-[#DFB13B] transition-colors">Reviews</a>
              <a href="#booking" className="hover:text-[#DFB13B] transition-colors">Book Now</a>
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/12 pt-7 text-xs text-[#FAF7F2]/65 sm:flex-row">
          <p>© {new Date().getFullYear()} Event By Koosvic. All rights reserved.</p>
          <p>Weddings · Balloon Decor · Birthdays · Christenings · Corporate · Florals</p>
        </div>
      </div>
    </footer>
  );
}
