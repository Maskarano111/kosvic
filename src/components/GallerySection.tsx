import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryCategory } from '../data/eventData';
import { filterGalleryItems, getNextLightboxIndex } from '../utils/booking';
import { ImageWithFallback } from './ImageWithFallback';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(
    () => filterGalleryItems(GALLERY_ITEMS, activeCategory),
    [activeCategory]
  );

  const activePhoto =
    lightboxIndex !== null && lightboxIndex >= 0 && lightboxIndex < visibleItems.length
      ? visibleItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : getNextLightboxIndex(prev, visibleItems.length, 'next')
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : getNextLightboxIndex(prev, visibleItems.length, 'prev')
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, visibleItems.length]);

  const handleCategoryChange = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : getNextLightboxIndex(prev, visibleItems.length, 'prev')
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : getNextLightboxIndex(prev, visibleItems.length, 'next')
    );
  };

  return (
    <section id="gallery" className="scroll-mt-20 bg-[#FAF7F2] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p
              className="text-3xl text-[#C49112] sm:text-4xl"
              style={{ fontFamily: 'var(--font-script)' }}
            >
              Signature Portfolio
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#4B2410] sm:text-4xl lg:text-[42px]">
              Moments Styled by Koosvic
            </h2>
          </div>

          <p className="text-sm text-[#4B2410]/70 tabular-nums" data-testid="gallery-count">
            Showing {visibleItems.length} of {GALLERY_ITEMS.length} curated installations
          </p>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter portfolio gallery by event category"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-[#4B2410]/12 pb-5"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(category)}
                className={`min-h-[42px] cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49112] ${
                  isSelected
                    ? 'bg-[#4B2410] text-white shadow-xs'
                    : 'bg-white text-[#4B2410]/80 hover:bg-[#4B2410]/8 hover:text-[#4B2410]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Responsive Balanced Portfolio Grid */}
        <div
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          data-testid="gallery-grid"
        >
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${item.title} (${item.category}) in lightbox`}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#4B2410]/10 bg-white text-left transition-all duration-300 hover:border-[#C49112]/50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C49112]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#4B2410]">
                <ImageWithFallback
                  src={item.image}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  containerClassName="h-full w-full"
                  className={`${item.focalClass ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-110`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2C1509]/70 via-[#2C1509]/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-85"
                />
                <div className="absolute right-3.5 bottom-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#4B2410] opacity-90 shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:bg-[#C49112] group-hover:text-white">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-[#9E730B]">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#4B2410] group-hover:text-[#9E730B] transition-colors">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Lightbox view: ${activePhoto.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C0D06]/92 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#C49112]/30 bg-[#2C1509] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-[#FAF7F2]">
              <div className="flex items-center gap-2 text-xs text-[#DFB13B] tabular-nums">
                <span>
                  {lightboxIndex + 1} / {visibleItems.length}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activePhoto.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activePhoto.guests}</span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#FAF7F2]/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#C49112]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Media Stage with Prev/Next */}
            <div className="relative flex items-center justify-center bg-[#1B0C05]">
              <div className="relative aspect-[4/3] max-h-[62vh] w-full overflow-hidden">
                <ImageWithFallback
                  src={activePhoto.image}
                  alt={activePhoto.imageAlt}
                  fallbackTitle={activePhoto.title}
                  loading="eager"
                  containerClassName="h-full w-full"
                  className={activePhoto.focalClass ?? 'object-center'}
                />
              </div>

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous photo"
                    className="absolute left-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#2C1509]/80 text-white transition-colors hover:border-[#C49112] hover:bg-[#C49112] focus-visible:outline-2 focus-visible:outline-white sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next photo"
                    className="absolute right-3 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#2C1509]/80 text-white transition-colors hover:border-[#C49112] hover:bg-[#C49112] focus-visible:outline-2 focus-visible:outline-white sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="border-t border-white/10 bg-[#2C1509] px-6 py-5 text-[#FAF7F2]">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl font-semibold text-white">
                  {activePhoto.title}
                </h3>
                <span className="text-xs text-[#DFB13B]">{activePhoto.location}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#FAF7F2]/80">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
