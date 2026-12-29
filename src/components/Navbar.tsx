import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onBookNowClick: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onBookNowClick }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleMobileBook = () => {
    setMobileMenuOpen(false);
    onBookNowClick();
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-[#4B2410]/10 bg-[#FAF7F2]/95 shadow-xs backdrop-blur-md'
          : 'border-b border-[#4B2410]/8 bg-[#FAF7F2]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-[74px] lg:px-8">
        {/* Zone 1: Brand lockup (single-line wordmark) */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C49112]"
        >
          <BrandMark variant="dark" className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-serif text-lg font-semibold tracking-tight text-[#4B2410] sm:text-xl">
            Event By Koosvic
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#4B2410]/80 transition-colors duration-150 hover:text-[#C49112] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C49112] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C49112] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onBookNowClick}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-full bg-[#4B2410] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#C49112] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49112] md:inline-flex"
          >
            Book Now
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#4B2410]/15 text-[#4B2410] transition-colors hover:border-[#C49112] hover:text-[#C49112] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49112] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#4B2410]/10 bg-[#FAF7F2] px-4 pt-3 pb-6 shadow-lg md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#4B2410] transition-colors hover:bg-[#4B2410]/5 hover:text-[#C49112]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <button
                type="button"
                onClick={handleMobileBook}
                className="flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-full bg-[#4B2410] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#C49112]"
              >
                Book Now
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
