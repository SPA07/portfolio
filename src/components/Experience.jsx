import { useTranslation } from 'react-i18next'

function Experience() {
  const { t } = useTranslation()
  const highlights = t('experience.highlights', { returnObjects: true })
  const certificates = t('experience.credentials.certificates', {
    returnObjects: true,
  })
  const languages = t('experience.credentials.languages', {
    returnObjects: true,
  })

  return (
    <section
      id="work"
      className="portfolio-section"
      aria-labelledby="experience-title"
    >
      <div className="section-container">
        <header className="section-header">
          <p className="section-eyebrow">{t('experience.eyebrow')}</p>
          <h2 id="experience-title" className="section-title">
            {t('experience.title')}
          </h2>
        </header>

        <article className="experience-entry">
          <div className="experience-role-bar">
            <div>
              <h3 className="experience-role">{t('experience.role')}</h3>
              <p className="experience-company">{t('experience.company')}</p>
            </div>
            <div className="experience-meta">
              <span>{t('experience.period')}</span>
              <span aria-hidden="true">·</span>
              <span>{t('experience.location')}</span>
            </div>
          </div>

          <ul className="experience-highlights">
            {highlights.map((item) => (
              <li key={item.title} className="experience-highlight-item">
                <h4 className="experience-highlight-title">{item.title}</h4>
                <p className="experience-highlight-desc">{item.description}</p>
              </li>
            ))}
          </ul>
        </article>

        <div className="credentials-grid">
          <div className="credential-block">
            <h3 className="credential-label">
              {t('experience.credentials.educationLabel')}
            </h3>
            <p className="credential-text">
              {t('experience.credentials.education')}
            </p>
          </div>

          <div className="credential-block">
            <h3 className="credential-label">
              {t('experience.credentials.certificatesLabel')}
            </h3>
            <ul className="credential-list">
              {certificates.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>

          <div className="credential-block">
            <h3 className="credential-label">
              {t('experience.credentials.languagesLabel')}
            </h3>
            <ul className="credential-list">
              {languages.map((lang) => (
                <li key={lang}>{lang}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
