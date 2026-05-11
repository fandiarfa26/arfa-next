'use client'

import type { ColumnDef } from '@tanstack/react-table'
import { Product } from '@/features/products/types/product.type'

export const productColumns: ColumnDef<Product>[] = [
  {
    header: 'No.',
    cell: ({ row }) => {
      return <div>{row.index + 1}</div>
    },
  },
  {
    accessorKey: 'name',

    header: 'Name',

    cell: ({ row }) => {
      return <div className="font-medium">{row.original.name}</div>
    },
  },

  {
    accessorKey: 'description',

    header: 'Description',

    cell: ({ row }) => {
      return (
        <div className="text-muted-foreground max-w-75 truncate">
          {row.original.description || '-'}
        </div>
      )
    },
  },

  {
    accessorKey: 'price',

    header: 'Price',

    cell: ({ row }) => {
      return <div>Rp {row.original.price.toFixed(0)}</div>
    },
  },
]
