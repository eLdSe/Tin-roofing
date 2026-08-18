import { useState } from 'react'
import type { Work } from '@entities/work/model/types'
import styles from './FlipCard.module.css'

interface FlipCardProps {
  work: Work
}

export function FlipCard({ work }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false)

  const cardClass = flipped ? `${styles.card} ${styles.flipped}` : styles.card

  return (
    <article className={cardClass}>
      <div className={styles.flipWrap}>
        <div className={styles.flipInner}>
          <div className={styles.face}>
            <span className={`${styles.stateTag} ${styles.stateTagBefore}`}>ДО</span>
            <img src={work.beforeImageUrl} alt={`${work.title} — до монтажа`} loading="lazy" />
          </div>
          <div className={`${styles.face} ${styles.faceBack}`}>
            <span className={`${styles.stateTag} ${styles.stateTagAfter}`}>ПОСЛЕ</span>
            <img src={work.afterImageUrl} alt={`${work.title} — после монтажа`} loading="lazy" />
          </div>
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.title}>{work.title}</p>
        <div className={styles.meta}>
          <span>{work.areaSqm} м²</span>
          <span>{work.profileCode}</span>
        </div>
        <button
          type="button"
          className={styles.toggleButton}
          onClick={() => setFlipped((v) => !v)}
          aria-pressed={flipped}
        >
          {flipped ? '← Показать «до»' : 'Показать «после» →'}
        </button>
      </div>
    </article>
  )
}
