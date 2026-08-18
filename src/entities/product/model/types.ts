export interface Product {
  id: string
  name: string
  /** Короткий тег-маркировка, как на складской бирке, например "ДОБОР" */
  tag: string
  description: string
  /** Цена "от", в рублях */
  priceFromRub: number
  unit: string
  /** URL изображения. Сейчас — placeholder, замени на реальное фото товара. */
  imageUrl: string
}
