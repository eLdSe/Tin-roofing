import styles from './ProfileVisual.module.css'

/**
 * Векторный срез гофролиста — фирменная графика вместо функционального
 * виджета. Читается как силуэт кровельного профиля в разрезе.
 */
export function ProfileVisual() {
  return (
    <div className={styles.wrap}>
      <svg
        className={styles.svg}
        viewBox="0 0 520 420"
        preserveAspectRatio="xMidYMid meet"
        role="img"
        aria-label="Профиль кровельного листа в разрезе"
      >
        <defs>
          <linearGradient id="sheetGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dfe2e4" />
            <stop offset="100%" stopColor="#a9adb0" />
          </linearGradient>
        </defs>

        <path
          d="M 20 260
             L 60 260 L 90 190 L 130 190 L 160 260
             L 200 260 L 230 190 L 270 190 L 300 260
             L 340 260 L 370 190 L 410 190 L 440 260
             L 480 260
             L 480 300
             L 440 300 L 410 230 L 370 230 L 340 300
             L 300 300 L 270 230 L 230 230 L 200 300
             L 160 300 L 130 230 L 90 230 L 60 300
             L 20 300 Z"
          fill="url(#sheetGrad)"
          stroke="#565b60"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        <line x1="90" y1="130" x2="90" y2="190" className={styles.dim} />
        <line x1="130" y1="130" x2="130" y2="190" className={styles.dim} />
        <line x1="80" y1="140" x2="140" y2="140" className={styles.dim} />
        <text x="110" y="125" textAnchor="middle" className={styles.dimText}>
          21 мм
        </text>

        <line x1="20" y1="330" x2="160" y2="330" className={styles.dim} />
        <line x1="20" y1="320" x2="20" y2="340" className={styles.dim} />
        <line x1="160" y1="320" x2="160" y2="340" className={styles.dim} />
        <text x="90" y="352" textAnchor="middle" className={styles.dimText}>
          шаг волны
        </text>

        <circle cx="440" cy="150" r="3" className={styles.rivetDot} />
        <text x="454" y="154" className={styles.label}>
          0.45–0.7 мм металл
        </text>
      </svg>
    </div>
  )
}
