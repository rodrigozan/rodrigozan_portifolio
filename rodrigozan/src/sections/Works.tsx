import { Suspense, lazy, useMemo, useState } from 'react'
import { useLanguage } from '../lib/useLanguage'
import worksData from '../data/works.json'
import type { Work } from '../lib/types'
import { WorkCard } from '../components/WorkCard'
import { Reveal } from '../components/Reveal'

const WorkModal = lazy(() =>
  import('../components/WorkModal').then((mod) => ({
    default: mod.WorkModal,
  })),
)

const works = worksData as Work[]

export function Works() {
  const { t } = useLanguage()
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [openWork, setOpenWork] = useState<Work | null>(null)

  const tags = useMemo(() => {
    const unique = new Set<string>()
    works.forEach((work) => work.tags.forEach((tag) => unique.add(tag)))
    return Array.from(unique).sort()
  }, [])

  const filteredWorks = activeTag
    ? works.filter((work) => work.tags.includes(activeTag))
    : works

  return (
    <section id="projetos" className="works">
      <Reveal>
        <p className="works__eyebrow">{t.works.eyebrow}</p>
        <h2 className="works__title">{t.works.title}</h2>
      </Reveal>

      <div
        className="works__filters"
        role="group"
        aria-label={t.works.filterLabel}
      >
        <button
          type="button"
          className={activeTag === null ? 'is-active' : ''}
          aria-pressed={activeTag === null}
          onClick={() => setActiveTag(null)}
        >
          {t.works.allLabel}
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={activeTag === tag ? 'is-active' : ''}
            aria-pressed={activeTag === tag}
            onClick={() => setActiveTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="works__grid">
        {filteredWorks.map((work) => (
          <WorkCard key={work.id} work={work} onOpen={setOpenWork} />
        ))}
      </div>

      <a href="#contato" className="works__cta">
        {t.works.cta}
      </a>

      {openWork ? (
        <Suspense fallback={null}>
          <WorkModal work={openWork} onClose={() => setOpenWork(null)} />
        </Suspense>
      ) : null}
    </section>
  )
}
