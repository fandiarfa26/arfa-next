import { AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

type ErrorStateProps = {
  error: string
  title?: string
  className?: string
}

export function ErrorState({ error, title, className }: ErrorStateProps) {
  return (
    <div
      className={cn(
        'border-destructive/20 bg-destructive/5 flex min-h-[200px] w-full flex-col items-center justify-center gap-4 rounded-lg border p-8 text-center',
        className,
      )}
    >
      <AlertCircle className="text-destructive h-10 w-10" />
      <div className="space-y-1">
        <h3 className="text-destructive font-semibold">
          {title ?? 'An error occurred'}
        </h3>
        <p className="text-destructive/80 text-sm">{error}</p>
      </div>
    </div>
  )
}
