import { Spinner } from '../ui/spinner'

type LoadingStateProps = {
  text?: string
}

export function LoadingState({ text }: LoadingStateProps) {
  return (
    <div className="flex flex-row items-center gap-2">
      <Spinner />
      <p>{text ?? 'Loading...'}</p>
    </div>
  )
}
