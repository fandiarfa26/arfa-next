import { useQuery } from '@tanstack/react-query'

import { productKeys } from '../constants/product.keys'
import { productService } from '../services/product.service'

export function useProducts() {
  return useQuery({
    queryKey: productKeys.lists(),
    queryFn: productService.getAll,
  })
}
