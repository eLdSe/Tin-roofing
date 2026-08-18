// Единый источник правды для брейкпоинтов.
// Значения продублированы в CSS вручную (см. комментарии у media queries) —
// CSS не может импортировать TS-константы без препроцессора,
// поэтому при изменении здесь нужно поменять и в *.module.css.
export const breakpoints = {
  tablet: 768,
  desktop: 1200,
} as const

export type Breakpoint = keyof typeof breakpoints
