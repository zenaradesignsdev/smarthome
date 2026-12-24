'use client'

import { useEffect } from 'react'
import { buttonVariants } from '@/components/ui/button'

interface ErrorPageProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center px-4 text-center">
      <h1 className="type-display text-6xl">Error</h1>
      <p className="mt-4 text-muted-foreground">An unexpected error occurred.</p>
      <button
        onClick={reset}
        className={buttonVariants({ className: 'mt-8' })}
      >
        Try again
      </button>
    </main>
  )
}
