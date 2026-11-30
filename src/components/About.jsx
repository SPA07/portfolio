import { useTranslation } from 'react-i18next'
import { SwappingText } from '@animate-ui/react/primitives/texts/swapping'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'

function About() {
    const { t } = useTranslation()
    const titleWords = [t('about.title'), t('about.role')]

    const SOCIAL_LINKS = [
        {
            id: 'github',
            href: 'https://github.com/SPA07',
            labelKey: 'header.githubLabel',
            Icon: GitHubIcon,
        },
        {
            id: 'linkedin',
            href: 'https://www.linkedin.com/in/salvador-pineda-arredondo2721/',
            labelKey: 'header.linkedinLabel',
            Icon: LinkedInIcon,
        },
    ]

    return (
        <section id="about" className="about-section" aria-labelledby="about-title">
            <div className="about-container">
                <h1 id="about-title" className="about-title">
                    <span className="swapping-title">
                        {titleWords.map((word) => (
                            <span
                                key={word}
                                aria-hidden="true"
                                className="swapping-title-sizer"
                            >
                                {word}
                            </span>
                        ))}
                        <span className="swapping-title-text">
                            <SwappingText
                                text={titleWords}
                                direction="up"
                                stagger={0.07}
                                duration={3500}
                            />
                        </span>
                    </span>
                </h1>

                <div className="about-content">
                    <p className="about-eyebrow">{t('about.eyebrow')}</p>
                    <p className="about-lead">{t('about.lead')}</p>
                    <p className="about-bio">{t('about.bio')}</p>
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
                    <p className="about-meta">{t('about.meta')}</p>
                </div>
            </div>
        </section>
    )
}

export default About
