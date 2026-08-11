import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { Work } from '../lib/types'
import { useLanguage } from '../lib/useLanguage'

export function WorkModal({
  work,
  onClose,
}: {
  work: Work
  onClose: () => void
}) {
  const { t } = useLanguage()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="work-modal__backdrop" onClick={onClose}>
      <div
        className="work-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="work-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          className="work-modal__close"
          onClick={onClose}
          aria-label={t.works.close}
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        <p className="work-modal__resultado">{work.resultado_destaque}</p>
        <h3 id="work-modal-title" className="work-modal__nome">
          {work.nome}
        </h3>
        <p className="work-modal__descricao">{work.descricao}</p>

        <ul className="work-modal__tags">
          {work.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        {work.link ? (
          <a
            href={work.link}
            target="_blank"
            rel="noreferrer"
            className="work-modal__link"
          >
            {t.works.viewOnGithub}
          </a>
        ) : null}
      </div>
    </div>
  )
}
