import { useLanguage } from '../lib/useLanguage'
import { Reveal } from '../components/Reveal'

export function Manifesto() {
  const { t } = useLanguage()

  return (
    <section className="manifesto">
      <Reveal className="manifesto__phrase">
        <p>{t.manifesto.phrase}</p>
      </Reveal>
    </section>
  )
}
