'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormInput } from '@/components/forms/form-input'
import { FormTextarea } from '@/components/forms/form-textarea'
import {
  ProductInput,
  productSchema,
} from '@/features/products/schemas/product.schema'
import { Button } from '@/components/ui/button'

export function ProductForm() {
  const form = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
    },
  })

  function handleSubmit(data: ProductInput) {
    console.log(data)
  }

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)}>
      <FormInput control={form.control} name="name" label="Name" />

      <FormTextarea
        control={form.control}
        name="description"
        label="Description"
      />

      <FormInput
        control={form.control}
        type="number"
        name="price"
        label="Price"
      />

      <Button type="submit">Submit</Button>
    </form>
  )
}
