export function ErrorState({ error }: { error: string }) {
  return (
    <div>
      <p className="text-red-500">{error}</p>
    </div>
  )
}
