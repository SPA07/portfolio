import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  RotatingText,
  RotatingTextContainer,
} from '@animate-ui/react/primitives/texts/rotating'
import CloseIcon from '@mui/icons-material/Close'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import MenuIcon from '@mui/icons-material/Menu'
import { SUPPORTED_LANGUAGES } from '../i18n'

const NAV_SECTIONS = [
  { id: 'about', labelKey: 'nav.about' },
  { id: 'projects', labelKey: 'nav.projects' },
  { id: 'contact', labelKey: 'nav.contact' },
  { id: 'hire', labelKey: 'nav.hire'}
]

const SOCIAL_LINKS = [
  {
    id: 'github',
    href: 'https://github.com/SPA07',
    labelKey: 'header.githubLabel',
    Icon: GitHubIcon,
  },
  {
    id: 'linkedin',
    href: 'https://www.linkedin.com/',
    labelKey: 'header.linkedinLabel',
    Icon: LinkedInIcon,
  },
]

function Header() {
  const { t, i18n } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const currentLanguage = i18n.resolvedLanguage || i18n.language

  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className="site-header">
      <h1>
        <RotatingTextContainer
          text={[t('header.title'), t('header.role')]}
          align="start"
          delay={2500}
          duration={3000}
          y={-24}
          style={{ paddingBlock: 0 }}
        >
          <RotatingText />
        </RotatingTextContainer>
      </h1>

      <button
        type="button"
        className="menu-toggle-btn"
        onClick={() => setIsMenuOpen(true)}
        aria-expanded={isMenuOpen}
        aria-controls="header-menu"
        aria-label={t('header.openMenuLabel')}
      >
        <MenuIcon aria-hidden="true" />
      </button>

      {isMenuOpen && (
        <div
          className="menu-backdrop"
          aria-hidden="true"
          onClick={closeMenu}
        />
      )}

      <div
        id="header-menu"
        className={isMenuOpen ? 'header-menu open' : 'header-menu'}
      >
        <div className="drawer-header">
          <button
            type="button"
            className="menu-close-btn"
            onClick={closeMenu}
            aria-label={t('header.closeMenuLabel')}
          >
            <CloseIcon aria-hidden="true" />
          </button>
        </div>

        <nav aria-label={t('nav.label')} className="header-nav">
          <ul className="nav-list">
            {NAV_SECTIONS.map(({ id, labelKey }) => (
              <li key={id}>
                <a href={`#${id}`} className="nav-link" onClick={closeMenu}>
                  {t(labelKey)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <div
            role="group"
            aria-label={t('header.socialLabel')}
            className="social-links"
          >
            {SOCIAL_LINKS.map(({ id, href, labelKey, Icon }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(labelKey)}
                className="social-link"
              >
                <Icon fontSize="small" aria-hidden="true" />
              </a>
            ))}
          </div>

          <div
            role="group"
            aria-label={t('header.languageLabel')}
            className="lang-switcher"
          >
            {SUPPORTED_LANGUAGES.map(({ code, label, name }) => {
              const isActive = currentLanguage?.startsWith(code)
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => i18n.changeLanguage(code)}
                  aria-pressed={isActive}
                  aria-label={name}
                  className={isActive ? 'lang-btn active' : 'lang-btn'}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header