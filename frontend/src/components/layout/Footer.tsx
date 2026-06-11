import { Link } from 'react-router-dom'

import { useI18n } from '../../i18n'
import type { TranslationKey } from '../../i18n'

const EXPLORE_LINKS = [
  { labelKey: 'footer.linkLessons', to: '/lessons' },
  { labelKey: 'footer.linkLanguages', to: '/languages' },
  { labelKey: 'footer.linkStories', to: '/stories-cultures' },
] satisfies ReadonlyArray<{ labelKey: TranslationKey; to: string }>

const ABOUT_LINKS = [
  { labelKey: 'footer.linkAbout', to: '/#about' },
  { labelKey: 'footer.linkLogin', to: '/login' },
] satisfies ReadonlyArray<{ labelKey: TranslationKey; to: string }>

function FooterColumn({
  headingKey,
  links,
}: {
  headingKey: TranslationKey
  links: ReadonlyArray<{ labelKey: TranslationKey; to: string }>
}) {
  const { t } = useI18n()

  return (
    <div>
      <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-sand-100">
        {t(headingKey)}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.labelKey}>
            <Link
              to={link.to}
              className="text-sm text-cream-100/85 transition hover:text-white hover:underline"
            >
              {t(link.labelKey)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer className="relative shrink-0 overflow-hidden bg-forest-700 text-cream-100">
      <div
        className="pointer-events-none absolute -left-12 -top-12 h-56 w-56 rounded-full bg-forest-500/30 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-10 right-0 h-44 w-44 bg-[url('/images/patterns/pattern-band.png')] bg-contain bg-no-repeat opacity-[0.08]"
        aria-hidden
      />

      <div className="section relative grid gap-10 py-12 sm:py-14 md:grid-cols-[1.6fr_1fr_1fr] md:gap-12">
        {/* Brand */}
        <div className="max-w-md">
          <Link to="/" className="flex items-center gap-3" aria-label={t('nav.sounglahHome')}>
            <img
              src="/images/brand/logo-placeholder.png"
              alt=""
              className="h-12 w-auto shrink-0 rounded-full bg-cream-50/10"
              aria-hidden
            />
            <span className="font-serif text-2xl font-bold text-white">Sounglah</span>
          </Link>
          <p className="mt-4 text-sm leading-6 text-cream-100/85">{t('footer.mission')}</p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream-100/20 bg-forest-600/60 px-3.5 py-1.5 text-xs font-semibold text-sand-100">
            {t('nav.tagline')}
          </p>
        </div>

        <FooterColumn headingKey="footer.explore" links={EXPLORE_LINKS} />
        <FooterColumn headingKey="footer.about" links={ABOUT_LINKS} />
      </div>

      <div className="relative border-t border-cream-100/15">
        <div className="section flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-cream-100/70 sm:flex-row sm:text-left">
          <p>{t('footer.copyright', { year })}</p>
          <p>{t('footer.tagline')}</p>
        </div>
      </div>
    </footer>
  )
}
