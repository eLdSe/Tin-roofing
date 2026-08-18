import styles from './SeamDivider.module.css'

/**
 * Фирменный разделитель секций — имитирует фальцевый шов на жестяном листе
 * с рядом клёпок. Ширина адаптивная, шаг клёпок задаётся через viewBox.
 */
export function SeamDivider() {
  const rivetCount = 24
  const rivets = Array.from({ length: rivetCount }, (_, i) => i)

  return (
    <div className={styles.wrap} role="presentation" aria-hidden="true">
      <svg
        className={styles.svg}
        viewBox={`0 0 ${rivetCount * 40} 24`}
        preserveAspectRatio="none"
      >
        <line
          x1="0"
          y1="12"
          x2={rivetCount * 40}
          y2="12"
          className={styles.seamLine}
        />
        {rivets.map((i) => (
          <circle key={i} cx={i * 40 + 20} cy="12" r="3" className={styles.rivet} />
        ))}
      </svg>
    </div>
  )
}
