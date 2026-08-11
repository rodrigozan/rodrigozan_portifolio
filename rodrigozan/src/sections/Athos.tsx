import { useLanguage } from '../lib/useLanguage'
import { Reveal } from '../components/Reveal'

export function Athos() {
  const { t } = useLanguage()

  return (
    <section id="athos" className="athos">
      <Reveal>
        <p className="athos__eyebrow">{t.athos.eyebrow}</p>
        <h2 className="athos__title">{t.athos.title}</h2>
        <p className="athos__lead">{t.athos.lead}</p>
        <p className="athos__note">{t.athos.note}</p>
      </Reveal>
    </section>
  )
}
