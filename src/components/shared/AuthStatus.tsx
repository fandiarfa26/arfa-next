import Link from 'next/link'
import { auth, signOut } from '@/lib/auth/auth'
import { Button } from '@/components/ui/button'

export async function AuthStatus() {
  const session = await auth()

  if (!session) {
    return (
      <div className="flex items-center gap-4 rounded-lg border bg-white p-4 dark:bg-zinc-900">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Not signed in
        </p>
        <Link href="/login">
          <Button size="sm">Go to Login</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-4 rounded-lg border bg-white p-4 dark:bg-zinc-900">
      <div className="flex items-center gap-2">
        {session.user?.image && (
          <img
            src={session.user.image}
            alt={session.user.name || 'User'}
            className="h-8 w-8 rounded-full border"
          />
        )}
        <p className="text-sm font-medium">
          Signed in as {session.user?.name || session.user?.email}
        </p>
      </div>
      <form
        action={async () => {
          'use server'
          await signOut()
        }}
      >
        <Button variant="destructive" size="sm" type="submit">
          Sign Out
        </Button>
      </form>
    </div>
  )
}
