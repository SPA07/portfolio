import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Highlight,
  HighlightItem,
} from '@animate-ui/react/primitives/effects/highlight'
import CloseIcon from '@mui/icons-material/Close'
import MenuIcon from '@mui/icons-material/Menu'
import { SUPPORTED_LANGUAGES } from '../i18n'

const NAV_SECTIONS = [
  { id: 'about', labelKey: 'nav.about' },
  { id: 'work', labelKey: 'nav.work' },
  { id: 'skills', labelKey: 'nav.skills'},
  { id: 'projects', labelKey: 'nav.projects' },
  { id: 'contact', labelKey: 'nav.contact' },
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
            <Highlight
              controlledItems
              exitDelay={200}
              hover={false}
              defaultValue={NAV_SECTIONS[0]?.id}
              className="nav-highlight-pill"
            >
              {NAV_SECTIONS.map(({ id, labelKey }) => (
                <HighlightItem
                  key={id}
                  as="li"
                  value={id}
                  className="nav-list-item"
                >
                  <a href={`#${id}`} className="nav-link" onClick={closeMenu}>
                    {t(labelKey)}
                  </a>
                </HighlightItem>
              ))}
            </Highlight>
          </ul>
        </nav>

        <div className="header-actions">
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