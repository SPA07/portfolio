import { useTranslation } from 'react-i18next'

function Skills() {
  const { t } = useTranslation()
  const categories = t('skills.categories', { returnObjects: true })

  return (
    <section
      id="skills"
      className="portfolio-section"
      aria-labelledby="skills-title"
    >
      <div className="section-container">
        <header className="section-header">
          <p className="section-eyebrow">{t('skills.eyebrow')}</p>
          <h2 id="skills-title" className="section-title">
            {t('skills.title')}
          </h2>
        </header>

        <div className="skills-grid">
          {categories.map((category) => (
            <div key={category.title} className="skill-category">
              <h3 className="skill-category-title">{category.title}</h3>
              <ul className="skill-tags">
                {category.items.map((skill) => (
                  <li key={skill} className="skill-tag">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
