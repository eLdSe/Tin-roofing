import { useState } from 'react'
import type { Product } from '@entities/product/model/types'

export function useProductModal() {
  const [selected, setSelected] = useState<Product | null>(null)

  function open(product: Product) {
    setSelected(product)
  }

  function close() {
    setSelected(null)
  }

  return { selected, open, close }
}
