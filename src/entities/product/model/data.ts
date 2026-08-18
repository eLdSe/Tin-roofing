import type { Product } from "./types";

// imageUrl — временные placeholder-фото (picsum.photos, стабильные по seed).
// Чтобы заменить на реальные фото: положи файл в src/shared/assets/products/
// и укажи путь вместо URL, либо просто замени ссылку здесь.
export const products: Product[] = [
  {
    id: "chimney-cap",
    name: "Колпак на дымоход",
    tag: "КОЛПАК",
    description: "Защита трубы от осадков и мусора, оцинковка или полимер",
    priceFromRub: 2400,
    unit: "шт",
    imageUrl: "https://picsum.photos/seed/chimney-cap-tin/640/480",
  },
  {
    id: "ridge-cap",
    name: "Конёк кровельный",
    tag: "КОНЁК",
    description: "Планка для стыка скатов, длина 1250мм, толщина 0.45мм",
    priceFromRub: 780,
    unit: "шт",
    imageUrl: "https://picsum.photos/seed/ridge-cap-tin/640/480",
  },
  {
    id: "window-sill",
    name: "Отлив оконный",
    tag: "ОТЛИВ",
    description: "Отвод воды от окна, ширина под заказ 100–400мм",
    priceFromRub: 350,
    unit: "пог.м",
    imageUrl: "https://picsum.photos/seed/window-sill-tin/640/480",
  },
  {
    id: "gutter-funnel",
    name: "Воронка водосточная",
    tag: "ВОРОНКА",
    description: "Приёмная воронка для водостока, диаметр 100–160мм",
    priceFromRub: 1150,
    unit: "шт",
    imageUrl: "https://picsum.photos/seed/gutter-funnel-tin/640/480",
  },
  {
    id: "valley-gutter",
    name: "Ендова кровельная",
    tag: "ЕНДОВА",
    description: "Внутренний/наружный стык скатов, комплект нижняя+верхняя",
    priceFromRub: 690,
    unit: "пог.м",
    imageUrl: "https://picsum.photos/seed/valley-gutter-tin/640/480",
  },
  {
    id: "wall-junction",
    name: "Примыкание к стене",
    tag: "ПРИМЫКАНИЕ",
    description: "Планка герметизации стыка кровли и стены/трубы",
    priceFromRub: 520,
    unit: "пог.м",
    imageUrl: "https://picsum.photos/seed/wall-junction-tin/640/480",
  },
];
