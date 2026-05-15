import { Spinner } from '../ui/spinner'
import { cn } from '@/lib/utils/cn'

type LoadingStateProps = {
  text?: string
  className?: string
}

export function LoadingState({ text, className }: LoadingStateProps) {
  return (
    <div
      className={cn(
        'text-muted-foreground flex min-h-[200px] w-full flex-col items-center justify-center gap-4',
        className,
      )}
    >
      <Spinner className="size-8" />
      <p className="text-sm font-medium">{text ?? 'Loading...'}</p>
    </div>
  )
}
