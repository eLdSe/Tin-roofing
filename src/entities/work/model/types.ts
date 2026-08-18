export interface Work {
  id: string
  /** Короткий заголовок объекта, например "Частный дом, ст. Ессентукская" */
  title: string
  areaSqm: number
  profileCode: string
  /** Фото "до" монтажа. */
  beforeImageUrl: string
  /** Фото "после" монтажа. */
  afterImageUrl: string
}
