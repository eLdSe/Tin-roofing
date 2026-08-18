import { Container } from '@shared/ui/Container/Container'
import { works } from '@entities/work/model/data'
import { FlipCard } from '@features/before-after-flip/ui/FlipCard'
import { useSlider } from '@shared/lib/useSlider'
import styles from './WorksSlider.module.css'

export function WorksSlider() {
  const { index, canPrev, canNext, goPrev, goNext, goTo, handleTouchStart, handleTouchEnd } =
    useSlider(works.length)

  return (
    <section className={styles.section} id="works">
      <Container>
        <h2 className={styles.heading}>Смонтированные объекты</h2>
        <p className={styles.subheading}>
          Нажмите «Показать после» на карточке — фото перевернётся
        </p>

        <div className={styles.sliderRow}>
          <button
            type="button"
            className={styles.arrow}
            onClick={goPrev}
            disabled={!canPrev}
            aria-label="Предыдущий объект"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div
            className={styles.viewport}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className={styles.track}
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {works.map((w) => (
                <div className={styles.slide} key={w.id}>
                  <FlipCard work={w} />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className={styles.arrow}
            onClick={goNext}
            disabled={!canNext}
            aria-label="Следующий объект"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className={styles.dots}>
          {works.map((w, i) => (
            <button
              key={w.id}
              type="button"
              className={i === index ? `${styles.dot} ${styles.dotActive}` : styles.dot}
              onClick={() => goTo(i)}
              aria-label={`Объект ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
