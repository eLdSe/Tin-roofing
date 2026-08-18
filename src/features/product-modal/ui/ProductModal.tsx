import { useEffect } from "react";
import type { Product } from "@entities/product/model/types";
import styles from "./ProductModal.module.css";

const rubFormatter = new Intl.NumberFormat("ru-RU", {
  style: "currency",
  currency: "RUB",
  maximumFractionDigits: 0,
});

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose();
  }

  return (
    <div
      className={styles.backdrop}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div className={styles.panel}>
        <div className={styles.imageWrap}>
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Закрыть"
          >
            ✕
          </button>
          <span className={styles.tag}>{product.tag}</span>
          <img
            className={styles.image}
            src={product.imageUrl}
            alt={product.name}
          />
        </div>
        <div className={styles.body}>
          <h3 id="product-modal-title" className={styles.name}>
            {product.name}
          </h3>
          <p className={styles.desc}>{product.description}</p>
          <div className={styles.priceRow}>
            <span className={styles.priceLabel}>от, за {product.unit}</span>
            <span className={styles.price}>
              {rubFormatter.format(product.priceFromRub)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
