import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="/" className={styles.logo}>
          ЖЕСТЬ<span className={styles.logoAccent}>КРОВ</span>
        </a>
        <nav className={styles.nav}>
          <a className={styles.navLink} href="#products">
            Каталог
          </a>
          <a className={styles.navLink} href="#works">
            Наши работы
          </a>
          <a className={styles.navLink} href="#contacts">
            Контакты
          </a>
        </nav>
        <a className={styles.phone} href="tel:+79220768917">
          +7 922 076-89-17
        </a>
      </div>
    </header>
  );
}
