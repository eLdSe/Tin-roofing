import type { Work } from "./types";

// afterImageUrl / beforeImageUrl — временные placeholder-фото.
// Замени на реальные фото объектов в src/shared/assets/works/,
// когда они появятся — остальная вёрстка не изменится.
export const works: Work[] = [
  {
    id: "work-1",
    title: "Частный дом, ст. Ессентукская",
    areaSqm: 140,
    profileCode: "С21",
    beforeImageUrl: "https://picsum.photos/seed/roof-before-1/640/480",
    afterImageUrl: "https://picsum.photos/seed/roof-after-1/640/480",
  },
  {
    id: "work-2",
    title: "Дачный дом, Кисловодск",
    areaSqm: 78,
    profileCode: "С8",
    beforeImageUrl: "https://picsum.photos/seed/roof-before-2/640/480",
    afterImageUrl: "https://picsum.photos/seed/roof-after-2/640/480",
  },
  {
    id: "work-3",
    title: "Хозблок, п. Индустрия",
    areaSqm: 52,
    profileCode: "С8",
    beforeImageUrl: "https://picsum.photos/seed/roof-before-3/640/480",
    afterImageUrl: "https://picsum.photos/seed/roof-after-3/640/480",
  },
  {
    id: "work-4",
    title: "Коттедж, Пятигорск",
    areaSqm: 210,
    profileCode: "МП20",
    beforeImageUrl: "https://picsum.photos/seed/roof-before-4/640/480",
    afterImageUrl: "https://picsum.photos/seed/roof-after-4/640/480",
  },
  {
    id: "work-5",
    title: "Гараж на два авто, Кисловодск",
    areaSqm: 64,
    profileCode: "НС35",
    beforeImageUrl: "https://picsum.photos/seed/roof-before-5/640/480",
    afterImageUrl: "https://picsum.photos/seed/roof-after-5/640/480",
  },
  {
    id: "work-6",
    title: "Баня, ст. Боргустанская",
    areaSqm: 36,
    profileCode: "С8",
    beforeImageUrl: "https://picsum.photos/seed/roof-before-6/640/480",
    afterImageUrl: "https://picsum.photos/seed/roof-after-6/640/480",
  },
];
