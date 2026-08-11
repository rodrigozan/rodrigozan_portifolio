import { useLanguage } from '../lib/useLanguage'
import { Reveal } from '../components/Reveal'

export function About() {
  const { t } = useLanguage()

  return (
    <section id="sobre" className="about">
      <Reveal>
        <p className="about__eyebrow">{t.about.eyebrow}</p>
        <h2 className="about__title">{t.about.title}</h2>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="about__body">
          <div className="about__bio">
            {t.about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="about__stats">
            {t.about.stats.map((stat) => (
              <div key={stat.label} className="about__stat">
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="about__timeline">
          <p className="about__timeline-eyebrow">{t.about.timelineEyebrow}</p>
          <ol>
            {t.about.timeline.map((job) => (
              <li key={`${job.role}-${job.period}`}>
                <span className="about__timeline-role">{job.role}</span>
                <span className="about__timeline-org">{job.org}</span>
                <span className="about__timeline-period">{job.period}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </section>
  )
}
