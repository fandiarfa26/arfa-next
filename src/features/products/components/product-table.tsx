import { DataTable } from '@/components/tables/data-table'
import { productColumns } from './product-columns'
import { useProducts } from '../hooks/use-products'
import { LoadingState } from '@/components/feedback/loading-state'
import { ErrorState } from '@/components/feedback/error-state'

export function ProductTable() {
  const { data, isLoading, isError, error } = useProducts()

  if (isLoading) {
    return <LoadingState />
  }

  if (isError) {
    return <ErrorState error={error.message} />
  }

  return <DataTable columns={productColumns} data={data ?? []} />
}
