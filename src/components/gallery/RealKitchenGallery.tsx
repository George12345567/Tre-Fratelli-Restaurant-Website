'use client';

import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Camera, ZoomIn } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import { getLocalized } from '@/data/types';
import {
  kitchenGalleryCategories,
  kitchenGalleryPhotos,
  type KitchenGalleryCategory,
  type KitchenGalleryPhoto,
} from '@/data/kitchenGallery';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { GalleryLightboxModal } from './GalleryLightboxModal';

interface RealKitchenGalleryProps {
  locale: Locale;
  variant: 'home' | 'menu';
}

interface ScrollFlipPhotoProps {
  photo: KitchenGalleryPhoto;
  index: number;
  locale: Locale;
  onInspect: (index: number) => void;
}

function ScrollFlipPhoto({ photo, index, locale, onInspect }: ScrollFlipPhotoProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = usePrefersReducedMotion();
  const title = getLocalized(photo.title, locale);

  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ['start 95%', 'end 10%'],
  });

  // Matches the scroll-linked 3D page-flip motion used in HomeEventsShowcaseSection.
  const rotateX = useTransform(scrollYProgress, [0, 0.36, 0.75, 1], [28, 0, 0, -18]);
  const scale = useTransform(scrollYProgress, [0, 0.36, 0.75, 1], [0.9, 1, 1, 0.94]);
  const y = useTransform(scrollYProgress, [0, 0.36, 0.75, 1], [48, 0, 0, -28]);
  const opacity = useTransform(scrollYProgress, [0, 0.28, 0.78, 1], [0.15, 1, 1, 0.35]);

  return (
    <div ref={itemRef} style={{ perspective: '1200px' }} className="w-full">
      <motion.div
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                scale,
                y,
                opacity,
                transformOrigin: 'center bottom',
              }
        }
        className="w-full will-change-transform motion-reduce:transform-none! motion-reduce:opacity-100!"
      >
        <button
          type="button"
          onClick={() => onInspect(index)}
          aria-label={`${title} — ${locale === 'it' ? 'Ingrandisci foto' : 'Inspect photo'}`}
          className="group relative block w-full aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden bg-[var(--palette-stone-beige-light)] shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--palette-italian-red)]"
        >
          <img
            src={photo.src}
            alt={title}
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-700 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03] ${
              photo.objectPosition === 'top' ? 'object-top' : 'object-center'
            }`}
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3.5 end-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/55 backdrop-blur-md text-white border border-white/25 opacity-0 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100 transition-opacity duration-200"
          >
            <ZoomIn size={16} />
          </span>
        </button>
      </motion.div>
    </div>
  );
}

export function RealKitchenGallery({ locale, variant }: RealKitchenGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<KitchenGalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (variant === 'home') {
      return kitchenGalleryPhotos.filter((photo) => photo.featuredOnHome);
    }
    if (activeCategory === 'all') {
      return kitchenGalleryPhotos;
    }
    return kitchenGalleryPhotos.filter((photo) => photo.category === activeCategory);
  }, [variant, activeCategory]);

  const countsByCategory = useMemo(() => {
    const counts: Record<KitchenGalleryCategory, number> = {
      all: kitchenGalleryPhotos.length,
      antipasti: 0,
      'seafood-paella': 0,
      'pizza-salads': 0,
    };
    for (const photo of kitchenGalleryPhotos) {
      counts[photo.category] += 1;
    }
    return counts;
  }, []);

  const isHome = variant === 'home';

  return (
    <section
      id={isHome ? 'home-kitchen-gallery' : 'menu-real-gallery'}
      aria-labelledby={isHome ? 'home-gallery-heading' : 'menu-gallery-heading'}
      className={
        isHome
          ? 'scroll-mt-24 sm:scroll-mt-28 py-10 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto'
          : 'scroll-mt-24 sm:scroll-mt-28 pt-6 sm:pt-10 pb-2'
      }
    >
      {/* Clean Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 sm:pb-8">
        <div className="space-y-2 text-start max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--palette-italian-red)]">
            <Camera size={14} aria-hidden="true" />
            <span>
              {locale === 'it'
                ? 'Scatti Reali dalla Cucina'
                : 'Real Kitchen Photography'}
            </span>
          </div>

          <h2
            id={isHome ? 'home-gallery-heading' : 'menu-gallery-heading'}
            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--palette-espresso)] tracking-tight"
          >
            {isHome
              ? locale === 'it'
                ? 'I Nostri Piatti, Dal Vivo'
                : 'Our Dishes, Fresh From the Pass'
              : locale === 'it'
                ? 'Galleria Reale dei Piatti'
                : 'Real Dish Gallery'}
          </h2>
        </div>

        {isHome && (
          <Link
            href="/menu#menu-real-gallery"
            className="inline-flex min-h-11 items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-full bg-[var(--palette-espresso)] hover:bg-[var(--palette-italian-red)] text-[var(--palette-warm-ivory)] text-xs sm:text-sm font-semibold transition-colors shrink-0"
          >
            <span>
              {locale === 'it'
                ? `Tutte le ${kitchenGalleryPhotos.length} foto nel Menù`
                : `All ${kitchenGalleryPhotos.length} photos in Menu`}
            </span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* Category Filter Pills (Menu Gallery) */}
      {!isHome && (
        <div
          role="group"
          aria-label={locale === 'it' ? 'Filtra fotografie per categoria' : 'Filter photos by category'}
          className="mb-6 sm:mb-8 flex flex-wrap items-center gap-2"
        >
          {kitchenGalleryCategories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex min-h-11 items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all active:scale-[0.97] cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--palette-italian-red)] text-white shadow-sm'
                    : 'bg-[var(--surface)] text-[var(--palette-espresso)] border border-[var(--palette-aged-brass)]/35 hover:border-[var(--palette-italian-red)]/50'
                }`}
              >
                <span>{getLocalized(cat.label, locale)}</span>
                <span
                  className={`text-[11px] font-mono tabular-nums px-1.5 py-0.5 rounded-full ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-[var(--palette-warm-ivory)] text-[var(--palette-espresso)]/75'
                  }`}
                >
                  {countsByCategory[cat.id]}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Pure Unboxed Photo Scroll Grid with 3D Scroll-Flip Motion */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {visiblePhotos.map((photo, index) => (
          <ScrollFlipPhoto
            key={photo.id}
            photo={photo}
            index={index}
            locale={locale}
            onInspect={setLightboxIndex}
          />
        ))}
      </div>

      {/* Full-Screen Lightbox */}
      <GalleryLightboxModal
        photos={visiblePhotos}
        activeIndex={lightboxIndex}
        locale={locale}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
}
