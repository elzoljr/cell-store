import { useMemo, useState } from 'react'
import { products } from '../models/products'

export function useCatalog(initial = 'celulares') {
  const [categoria, setCategoria] = useState(initial)
  const items = useMemo(() => products[categoria] || [], [categoria])
  return { categoria, setCategoria, items }
}

