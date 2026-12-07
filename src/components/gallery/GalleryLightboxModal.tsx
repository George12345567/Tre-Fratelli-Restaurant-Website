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
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const currentPhoto = isOpen ? photos[activeIndex] : null;
  const total = photos.length;

  useEffect(() => {
    if (!isOpen) return;

    lastFocusedRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && total > 1 && activeIndex !== null) {
        onSelectIndex((activeIndex - 1 + total) % total);
      } else if (event.key === 'ArrowRight' && total > 1 && activeIndex !== null) {
        onSelectIndex((activeIndex + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [isOpen, activeIndex, total, onClose, onSelectIndex]);

  if (!isOpen || !currentPhoto || activeIndex === null) return null;

  const title = getLocalized(currentPhoto.title, locale);
  const handlePrev = () => onSelectIndex((activeIndex - 1 + total) % total);
  const handleNext = () => onSelectIndex((activeIndex + 1) % total);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-8 overscroll-contain"
    >
      {/* Top Floating Controls */}
      <div className="fixed top-4 inset-x-4 sm:top-6 sm:inset-x-6 z-30 flex items-center justify-between pointer-events-none">
        <span className="pointer-events-auto inline-flex items-center px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-semibold border border-white/20 tabular-nums">
          {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label={locale === 'it' ? 'Chiudi' : 'Close'}
          className="pointer-events-auto inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md transition-all active:scale-[0.97] cursor-pointer"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {/* Pure Photo Stage */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative flex items-center justify-center max-w-[92vw] max-h-[84dvh]"
      >
        <img
          src={currentPhoto.src}
          alt={title}
          className="max-w-full max-h-[84dvh] w-auto h-auto object-contain rounded-2xl shadow-2xl select-none"
        />
      </div>

      {/* Prev / Next Floating Controls */}
      {total > 1 && (
        <div
          onClick={(event) => event.stopPropagation()}
          className="fixed inset-x-3 sm:inset-x-6 top-1/2 -translate-y-1/2 z-30 flex items-center justify-between pointer-events-none"
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label={locale === 'it' ? 'Foto precedente' : 'Previous photo'}
            className="pointer-events-auto inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md transition-all active:scale-[0.97] cursor-pointer"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label={locale === 'it' ? 'Foto successiva' : 'Next photo'}
            className="pointer-events-auto inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white border border-white/25 backdrop-blur-md transition-all active:scale-[0.97] cursor-pointer"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
