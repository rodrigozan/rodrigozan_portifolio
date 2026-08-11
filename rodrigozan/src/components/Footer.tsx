import { useLanguage } from '../lib/useLanguage'
import { GithubIcon, LinkedinIcon } from './icons'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer id="contato" className="footer">
      <p>{t.footer.text}</p>

      <div className="footer__social">
        <a href={t.social.github} target="_blank" rel="noreferrer">
          <GithubIcon size={16} />
          GitHub
        </a>
        <a href={t.social.linkedin} target="_blank" rel="noreferrer">
          <LinkedinIcon size={16} />
          LinkedIn
        </a>
      </div>
    </footer>
  )
}
