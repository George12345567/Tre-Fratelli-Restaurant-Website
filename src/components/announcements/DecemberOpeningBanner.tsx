import { Clock } from 'lucide-react';
import type { Locale } from '@/i18n/routing';
import { getLocalized } from '@/data/types';
import { restaurantSchedule } from '@/data/restaurantSchedule';

interface DecemberOpeningBannerProps {
  locale: Locale;
  compact?: boolean;
}

export function DecemberOpeningBanner({
  locale,
  compact = false,
}: DecemberOpeningBannerProps) {
  const notice = restaurantSchedule.decemberHolidayNotice;
  const noticeImageSrc = getLocalized(notice.originalNoticeImage, locale);
  const hoursHeading = locale === 'it' ? 'Orari di Apertura' : 'Opening Hours';

  return (
    <section
      aria-label={getLocalized(notice.badge, locale)}
      className={compact ? 'py-2' : 'py-3 sm:py-6'}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10">
        {/* Main Image Stage: the notice image itself IS the centerpiece */}
        <figure className="lg:col-span-7">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[var(--surface)] border border-[var(--palette-aged-brass)]/35 shadow-[0_14px_38px_rgba(43,31,26,0.08)]">
            <img
              src={noticeImageSrc}
              alt={getLocalized(notice.highlight, locale)}
              className="w-full aspect-[16/9] object-cover object-[50%_44%]"
              loading="lazy"
            />
          </div>
        </figure>

        {/* Clean, Uncluttered Information & Restaurant Hours Beside / Below the Image */}
        <div className="lg:col-span-5 space-y-3 sm:space-y-4 text-start">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-px bg-[var(--palette-italian-red)]" aria-hidden="true" />
            <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--palette-italian-red)]">
              {getLocalized(notice.badge, locale)}
            </span>
          </div>

          <h2
            className={`font-serif font-medium leading-snug text-[var(--palette-espresso)] text-balance ${
              compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
            }`}
          >
            {getLocalized(notice.highlight, locale)}
          </h2>

          <p className="text-xs sm:text-sm leading-relaxed text-[var(--palette-espresso)]/75">
            {getLocalized(notice.description, locale)}
          </p>

          {/* Clean Hairline Restaurant Opening Hours */}
          <div className="pt-3 border-t border-[var(--palette-aged-brass)]/30 space-y-2">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--palette-aged-brass)]">
              <Clock size={13} className="text-[var(--palette-italian-red)] shrink-0" aria-hidden="true" />
              <span>{hoursHeading}</span>
            </div>

            <dl className="divide-y divide-[var(--palette-aged-brass)]/20 text-xs sm:text-[13px] text-[var(--palette-espresso)]">
              {restaurantSchedule.rows.map((row) => {
                const isMondayRow = row.id === 'mon';
                return (
                  <div
                    key={row.id}
                    className="py-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                  >
                    <dt className="font-semibold">
                      {getLocalized(row.days, locale)}
                      {isMondayRow && (
                        <span className="ms-1.5 text-[11px] font-semibold text-[var(--palette-italian-red)]">
                          ({locale === 'it' ? 'Dicembre' : 'Dec'})
                        </span>
                      )}
                    </dt>

                    <dd className="font-mono text-xs font-medium tabular-nums text-end">
                      {isMondayRow ? (
                        <span>
                          12:00 – 15:00 ·{' '}
                          <strong className="font-bold text-[var(--palette-italian-red)]">
                            18:30 – 00:00
                          </strong>
                        </span>
                      ) : row.id === 'sun' ? (
                        <span>
                          12:00 – 00:00{' '}
                          <span className="font-sans text-[11px] font-normal text-[var(--palette-espresso)]/65">
                            ({locale === 'it' ? 'continuato' : 'all day'})
                          </span>
                        </span>
                      ) : (
                        <span>
                          {row.shifts
                            .filter((s) => !s.isClosed && s.time)
                            .map((s) => s.time)
                            .join(' · ')}
                        </span>
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
