import { Container } from "@shared/ui/Container/Container";
import { Button } from "@shared/ui/Button/Button";
import { SeamDivider } from "@shared/ui/SeamDivider/SeamDivider";
import { ProfileVisual } from "@widgets/profile-visual/ProfileVisual";
import styles from "./Hero.module.css";

export function Hero() {
  function scrollToProducts() {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  }

  function scrollToContacts() {
    document.getElementById("contacts")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className={styles.hero}>
      <Container>
        <div className={styles.grid}>
          <div>
            <p className={styles.eyebrow}>Работаем в Учкекене и Кисловодске</p>
            <h1 className={styles.headline}>
              Кровельная жесть.
              <br />
              Точный <span className={styles.headlineAccent}>профиль</span>,
              заводской цинк.
            </h1>
            <p className={styles.subline}></p>
            <div className={styles.badges}>
              <span className={styles.badge}>0.4–0.7 мм</span>
            </div>
            <div className={styles.ctaRow}>
              <Button onClick={scrollToProducts}>Смотреть каталог →</Button>
              <Button variant="ghost" onClick={scrollToContacts}>
                Оставить заявку
              </Button>
            </div>
          </div>

          <ProfileVisual />
        </div>

        <div className={styles.seamWrap}>
          <SeamDivider />
        </div>
      </Container>
    </section>
  );
}
