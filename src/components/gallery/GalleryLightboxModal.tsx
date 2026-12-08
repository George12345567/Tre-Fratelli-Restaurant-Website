'use client';

import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Locale } from '@/i18n/routing';
import { getLocalized } from '@/data/types';
import type { KitchenGalleryPhoto } from '@/data/kitchenGallery';

interface GalleryLightboxModalProps {
  photos: KitchenGalleryPhoto[];
  activeIndex: number | null;
  locale: Locale;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function GalleryLightboxModal({
  photos,
  activeIndex,
  locale,
  onClose,
  onSelectIndex,
}: GalleryLightboxModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const total = photos.length;
  const activePhoto =
    activeIndex !== null && activeIndex >= 0 && activeIndex < total
      ? photos[activeIndex]
      : null;

  useEffect(() => {
    if (activePhoto === null) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight' && activeIndex !== null) {
        event.preventDefault();
        onSelectIndex((activeIndex + 1) % total);
      } else if (event.key === 'ArrowLeft' && activeIndex !== null) {
        event.preventDefault();
        onSelectIndex((activeIndex - 1 + total) % total);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [activePhoto, activeIndex, total, onClose, onSelectIndex]);

  if (!activePhoto || activeIndex === null) return null;

  const altText = getLocalized(activePhoto.title, locale);
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={altText}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8 overscroll-contain animate-in fade-in duration-200"
    >
      {/* Top Floating Chrome Bar (Counter & Close Only) */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="fixed top-4 sm:top-6 inset-x-4 sm:inset-x-8 z-20 flex items-center justify-between pointer-events-none"
      >
        <span className="pointer-events-auto inline-flex items-center px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md text-xs font-mono font-bold text-white/95 border border-white/20 shadow-lg tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={locale === 'it' ? 'Chiudi foto' : 'Close photo'}
          className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/65 hover:bg-black/85 text-white border border-white/20 backdrop-blur-md shadow-lg transition-transform active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {/* Pure Image Viewport */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex max-h-[86vh] max-w-5xl items-center justify-center"
      >
        <img
          src={activePhoto.src}
          alt={altText}
          className="max-h-[84vh] w-auto max-w-full rounded-2xl sm:rounded-3xl object-contain shadow-2xl select-none"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => onSelectIndex(prevIndex)}
              aria-label={locale === 'it' ? 'Foto precedente' : 'Previous photo'}
              className="fixed start-3 sm:start-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 backdrop-blur-md shadow-lg transition-transform active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onSelectIndex(nextIndex)}
              aria-label={locale === 'it' ? 'Foto successiva' : 'Next photo'}
              className="fixed end-3 sm:end-6 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-black/60 hover:bg-black/85 text-white border border-white/20 backdrop-blur-md shadow-lg transition-transform active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
