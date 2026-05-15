import { cn } from '@/lib/utils/cn'

interface MainShellProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
}

export function MainShell({ children, className, ...props }: MainShellProps) {
  return (
    <main
      className={cn('container mx-auto flex-1 px-4 py-8', className)}
      {...props}
    >
      {children}
    </main>
  )
}
