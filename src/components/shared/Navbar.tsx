import Link from 'next/link'
import { ThemeSwitcher } from './ThemeSwitcher'
import { AuthStatus } from './AuthStatus'

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <span className="inline-block font-bold">Arfa Next</span>
          </Link>
          <nav className="hidden md:flex gap-6">
            <Link
              href="/products"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Products
            </Link>
            {/* Add more links here */}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <ThemeSwitcher />
          <AuthStatus />
        </div>
      </div>
    </header>
  )
}
