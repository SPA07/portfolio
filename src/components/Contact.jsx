import { useTranslation } from 'react-i18next'
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined'

function Contact() {
  const { t } = useTranslation()

  return (
    <section
      id="contact"
      className="portfolio-section contact-section"
      aria-labelledby="contact-title"
    >
      <div className="section-container contact-container">
        <header className="section-header contact-header">
          <p className="section-eyebrow">{t('contact.eyebrow')}</p>
          <h2 id="contact-title" className="section-title">
            {t('contact.title')}
          </h2>
          <p className="contact-availability">{t('contact.availability')}</p>
        </header>

        <div className="contact-items">
          <a
            href="mailto:salvador.pineda.dev@gmail.com"
            className="contact-item"
          >
            <EmailOutlinedIcon fontSize="small" aria-hidden="true" />
            <span>salvador.pineda.dev@gmail.com</span>
          </a>

          <a href="tel:+525548015831" className="contact-item">
            <PhoneOutlinedIcon fontSize="small" aria-hidden="true" />
            <span>5548015831</span>
          </a>

          <div className="contact-item contact-item-static">
            <LocationOnOutlinedIcon fontSize="small" aria-hidden="true" />
            <span>{t('contact.locationValue')}</span>
          </div>
        </div>

        <div
          role="group"
          aria-label={t('header.socialLabel')}
          className="social-links"
        >
          <a
            href="https://github.com/SPA07"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('header.githubLabel')}
            className="social-link"
          >
            <GitHubIcon fontSize="small" aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/salvador-pineda-arredondo2721/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('header.linkedinLabel')}
            className="social-link"
          >
            <LinkedInIcon fontSize="small" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
