import { AuthStatus } from '@/components/shared/AuthStatus'
import { EmptyState } from '@/components/feedback/empty-state'
import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center space-y-8 bg-zinc-50 font-sans dark:bg-black">
      <AuthStatus />

      <EmptyState
        title="No products found"
        description="Create your first product"
        action={<Button>Add Product</Button>}
      />
    </div>
  )
}
