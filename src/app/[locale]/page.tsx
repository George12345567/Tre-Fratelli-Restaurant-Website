import { hasLocale } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing, type Locale } from '@/i18n/routing';
import { Link } from '@/i18n/navigation';
import { ArrowRight, CalendarDays } from 'lucide-react';
import { HeroSection } from '@/components/home/HeroSection';
import { DecemberOpeningBanner } from '@/components/announcements/DecemberOpeningBanner';
import { HomeMenuScrollSection } from '@/components/home/HomeMenuScrollSection';
import { AboutRestaurantSection } from '@/components/home/AboutRestaurantSection';
import { RealKitchenGallery } from '@/components/gallery/RealKitchenGallery';
import { HomeEventsShowcaseSection } from '@/components/home/HomeEventsShowcaseSection';

interface PageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({ locale });

  return (
    <main id="main-content" tabIndex={-1} className="focus:outline-none">
      {/* ── 1. Video Hero Section (Full-Screen Side-Aligned Luxury) ── */}
      <HeroSection
        locale={locale}
        translations={{
          heroEyebrow: t('home.heroEyebrow'),
          heroTitle: t('home.heroTitle'),
          heroCopy: t('home.heroCopy'),
          reserveTable: t('home.reserveTable'),
          viewMenu: t('home.viewMenu'),
        }}
      />

      {/* ── December Holiday & Monday Evening Opening Highlight ── */}
      <div className="pt-8 sm:pt-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <DecemberOpeningBanner locale={locale as Locale} />
      </div>

      {/* ── 2. Menu Categories Showcase (Scroll-Linked Parallax & Card Animations) ── */}
      <HomeMenuScrollSection locale={locale as Locale} />

      {/* ── 3. About & Restaurant Information (Brand Emblem & Vital Info) ── */}
      <AboutRestaurantSection
        locale={locale}
        translations={{
          reserveTable: t('home.reserveTable'),
          exploreRestaurant: t('home.exploreRestaurant'),
        }}
      />

      {/* ── 3b. Real Kitchen & Dining Room Photo Showcase ── */}
      <RealKitchenGallery locale={locale as Locale} variant="home" />

      {/* ── 4. News, Events & Saturday Karaoke Showcase (Person-Free AI Visuals) ── */}
      <HomeEventsShowcaseSection locale={locale as Locale} />

      {/* ── 5. Bottom Reservation Callout ── */}
      <section className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[var(--palette-italian-red)] to-[var(--palette-italian-red-dark)] text-white rounded-2xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-start">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              {t('location.title')}
            </h3>
            <p className="text-stone-200 text-sm max-w-lg">
              {t('home.reservationCardCopy')}
            </p>
          </div>

          <Link
            href="/location"
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[var(--palette-warm-ivory)] text-[var(--palette-espresso)] hover:bg-white font-bold text-sm transition-all shadow-md shrink-0"
          >
            <CalendarDays size={18} aria-hidden="true" />
            <span>{t('nav.reserve')}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
