import { EmptyState } from '@/components/feedback/empty-state'
import { LoadingState } from '@/components/feedback/loading-state'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <LoadingState />
      <LoadingState text="test" />

      <EmptyState
        title="No products found"
        description="Create your first product"
        action={<Button>Add Product</Button>}
      />
    </div>
  )
}
