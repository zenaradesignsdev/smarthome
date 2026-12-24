export default function Loading() {
  return (
    <div
      className="flex min-h-[100dvh] items-center justify-center"
      aria-label="Loading"
      role="status"
    >
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-foreground" />
    </div>
  )
}
