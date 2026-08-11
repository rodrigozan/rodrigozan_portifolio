import { useLanguage } from '../lib/useLanguage'
import { GithubIcon, LinkedinIcon } from './icons'

export function Nav() {
  const { t, locale, toggleLocale } = useLanguage()

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>

      <header className="nav">
        <a href="#hero" className="nav__brand">
          {t.nav.name}
        </a>

        <nav className="nav__links" aria-label={t.nav.mainNavLabel}>
          {t.nav.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <button
            type="button"
            className="nav__lang"
            onClick={toggleLocale}
            aria-label={t.nav.languageToggleLabel}
            lang={locale === 'pt' ? 'en' : 'pt-BR'}
          >
            {t.nav.languageToggle}
          </button>

          <div className="nav__social">
            <a
              href={t.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={t.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={18} />
            </a>
          </div>
        </div>
      </header>
    </>
  )
}
