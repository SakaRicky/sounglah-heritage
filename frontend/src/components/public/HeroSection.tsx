import { Link } from 'react-router-dom'

import { useI18n } from '../../i18n'

/** Slightly stronger fade on the far left so copy sits on a softer canvas, still clearing before the characters. */
const HERO_IMAGE_FADE = `linear-gradient(to right, rgba(255,248,236,0.96) 0%, rgba(255,248,236,0.7) 16%, rgba(255,248,236,0.36) 30%, rgba(255,248,236,0.1) 44%, rgba(255,248,236,0) 58%)`

function CheckIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 text-forest-accent"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 8.5l3.2 3.2L13 4.5" />
    </svg>
  )
}

function TrustChips() {
  const { t } = useI18n()
  const chips = ['hero.trust.free', 'hero.trust.audio', 'hero.trust.family'] as const

  return (
    <ul className="mt-8 flex flex-wrap items-center gap-2.5">
      {chips.map((key) => (
        <li
          key={key}
          className="inline-flex items-center gap-2 rounded-full border border-forest-accent/15 bg-cream-50/80 px-3.5 py-1.5 text-sm font-semibold text-cocoa-body shadow-sm"
        >
          <CheckIcon />
          {t(key)}
        </li>
      ))}
    </ul>
  )
}

export function HeroSection() {
  const { t } = useI18n()

  return (
    <section
      className="relative flex w-full min-w-0 flex-col overflow-hidden bg-cream-hero max-md:min-h-[calc(100svh-5rem)] md:min-h-[520px]"
      aria-labelledby="hero-heading"
    >
      {/* Match navbar / page content: full-bleed band, inner content uses .section max-width + padding */}
      <div className="section relative flex min-h-0 w-full min-w-0 flex-1 flex-col max-md:min-h-0 md:min-h-[520px] md:flex-row md:items-stretch md:gap-6">
        {/* Copy — horizontal padding from .section; fixed column width on large screens */}
        <div className="relative z-10 flex w-full min-w-0 shrink-0 flex-col py-8 sm:py-10 md:w-[50%] lg:w-[min(55%,42rem)] md:flex-none md:justify-start lg:py-12">
          <div className="w-full shrink-0">
            <h1
              id="hero-heading"
              className="font-serif text-[42px] font-bold leading-[1.05] sm:text-[52px] lg:text-[64px] xl:text-[72px]"
            >
              <span className="block text-cocoa-ink">{t('hero.desktopTitleLine1')}</span>
              <span className="mt-1 block text-forest-accent">{t('hero.desktopTitleLine2')}</span>
            </h1>

            <p className="mt-5 text-lg leading-[1.7] text-cocoa-body">
              {t('hero.description')}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/lessons"
                className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-cta bg-forest-accent px-[26px] py-[14px] text-base font-semibold text-white shadow-button transition hover:bg-forest-accent-hover sm:w-auto"
              >
                {t('common.startLearning')}
                <span aria-hidden>→</span>
              </Link>
              <Link
                to="/#languages"
                className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-cta border-2 border-forest-accent bg-cream-hero px-[26px] py-[14px] text-base font-semibold text-forest-accent transition hover:bg-cream-100 sm:w-auto"
              >
                {t('hero.exploreLanguages')}
                <span aria-hidden className="text-lg">
                  🌍
                </span>
              </Link>
            </div>

            <TrustChips />
          </div>
        </div>

        {/* Desktop & Tablet: image column fills remaining width inside .section */}
        <div className="relative z-0 hidden min-h-0 min-w-0 flex-1 flex-col md:flex">
          <div className="relative min-h-0 flex-1">
            <img
              src="/images/hero/hero-family.png"
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-[center_32%]"
            />
            <div
              className="pointer-events-none absolute inset-0 z-[1]"
              style={{ backgroundImage: HERO_IMAGE_FADE }}
              aria-hidden
            />
          </div>
        </div>

        {/* Mobile: rounded card container with shadows avoids vertical gradient fade issues */}
        <div className="relative z-0 mt-6 h-[260px] sm:h-[320px] w-full overflow-hidden rounded-2xl border border-sand-200 shadow-soft md:hidden">
          <img
            src="/images/hero/hero-family.png"
            alt={t('hero.familyAlt')}
            className="h-full w-full object-cover object-[center_35%]"
          />
        </div>
      </div>
    </section>
  )
}
