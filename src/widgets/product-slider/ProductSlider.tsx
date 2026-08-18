import { Container } from '@shared/ui/Container/Container'
import { useSlider } from '@shared/lib/useSlider'
import { products } from '@entities/product/model/data'
import { useProductModal } from '@features/product-modal/model/useProductModal'
import { ProductModal } from '@features/product-modal/ui/ProductModal'
import styles from './ProductSlider.module.css'

const rubFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export function ProductSlider() {
  const { index, canPrev, canNext, goPrev, goNext, goTo, handleTouchStart, handleTouchEnd } =
    useSlider(products.length)
  const { selected, open, close } = useProductModal()

  return (
    <section className={styles.section} id="products">
      <Container>
        <h2 className={styles.heading}>Доборные элементы и фасонные изделия</h2>
        <p className={styles.subheading}>
          Нажмите на фото — покажем описание и цену. Фото временные, заменим на реальные
        </p>

        <div className={styles.sliderRow}>
          <button
            type="button"
            className={styles.arrow}
            onClick={goPrev}
            disabled={!canPrev}
            aria-label="Предыдущий товар"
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
              {products.map((p) => (
                <div className={styles.slide} key={p.id}>
                  <article
                    className={styles.card}
                    onClick={() => open(p)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') open(p)
                    }}
                  >
                    <div className={styles.imageWrap}>
                      <span className={styles.tag}>{p.tag}</span>
                      <img className={styles.image} src={p.imageUrl} alt={p.name} loading="lazy" />
                      <span className={styles.zoomHint}>нажмите для подробностей</span>
                    </div>
                    <div className={styles.body}>
                      <p className={styles.name}>{p.name}</p>
                      <div className={styles.priceRow}>
                        <span className={styles.priceLabel}>от, за {p.unit}</span>
                        <span className={styles.price}>{rubFormatter.format(p.priceFromRub)}</span>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className={styles.arrow}
            onClick={goNext}
            disabled={!canNext}
            aria-label="Следующий товар"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div className={styles.dots}>
          {products.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className={i === index ? `${styles.dot} ${styles.dotActive}` : styles.dot}
              onClick={() => goTo(i)}
              aria-label={`Товар ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>
      </Container>

      <ProductModal product={selected} onClose={close} />
    </section>
  )
}
