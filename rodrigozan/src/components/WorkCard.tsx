import { useState } from 'react'
import type { Work } from '../lib/types'

function initials(nome: string) {
  return nome
    .replace(/[_-]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

export function WorkCard({
  work,
  onOpen,
}: {
  work: Work
  onOpen: (work: Work) => void
}) {
  const [imageError, setImageError] = useState(false)

  return (
    <button
      type="button"
      className="work-card"
      onClick={() => onOpen(work)}
    >
      <div className="work-card__media">
        {imageError ? (
          <span className="work-card__monogram">{initials(work.nome)}</span>
        ) : (
          <img
            src={work.imagem}
            alt=""
            loading="lazy"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      <p className="work-card__resultado">{work.resultado_destaque}</p>
      <p className="work-card__nome">{work.nome}</p>

      <ul className="work-card__tags">
        {work.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </button>
  )
}
