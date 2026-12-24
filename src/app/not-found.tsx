import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center px-4 text-center">
      <h1 className="type-display text-6xl">404</h1>
      <p className="mt-4 text-muted-foreground">This page could not be found.</p>
      <Link
        href="/"
        className={buttonVariants({ className: 'mt-8' })}
      >
        Return home
      </Link>
    </main>
  )
}
