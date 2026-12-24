'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/cn'
import { buttonVariants } from '@/components/ui/button'

const links = [
  { label: 'Services', id: 'services' },
  { label: 'How We Work', id: 'process' },
  { label: 'Packages', id: 'packages' },
  { label: 'Contact', id: 'contact' },
]

const island = 'rounded-panel shadow-[0_10px_30px_-14px_hsl(204_16%_10%/0.45)]'

/** Label that rolls up to a second copy of itself on hover. */
function RollText({ children }: { children: string }) {
  return (
    <span className="relative block overflow-hidden leading-6">
      <span className="block transition-transform duration-300 ease-settle group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 translate-y-full transition-transform duration-300 ease-settle group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  )
}

/** Links with a camera-style frame that locks on to the hovered link, or else the section in view. */
function DesktopLinks() {
  const [current, setCurrent] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const [frame, setFrame] = useState<{ x: number; w: number } | null>(null)
  const refs = useRef<Record<string, HTMLAnchorElement | null>>({})
  const target = hovered ?? current

  useEffect(() => {
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target: el, isIntersecting }) =>
          isIntersecting ? visible.add(el.id) : visible.delete(el.id),
        )
        setCurrent(links.find(({ id }) => visible.has(id))?.id ?? null)
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    links.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const measure = useCallback(() => {
    const el = target ? refs.current[target] : null
    // Keep the last position when there is no target, so the frame fades out in place.
    if (el) setFrame({ x: el.offsetLeft, w: el.offsetWidth })
  }, [target])

  useEffect(() => {
    measure()
    document.fonts?.ready.then(measure)
  }, [measure])

  return (
    <nav
      aria-label="Main"
      onMouseLeave={() => setHovered(null)}
      className={cn(island, 'relative hidden h-14 items-center bg-card px-2 md:flex')}
    >
      <span
        aria-hidden
        className={cn(
          'pointer-events-none absolute left-0 top-2 h-10 transition-[transform,width,opacity] duration-500 ease-settle',
          target && frame ? 'opacity-100' : 'opacity-0',
        )}
        style={frame ? { width: frame.w, transform: `translateX(${frame.x}px)` } : undefined}
      >
        {['left-0 top-0 border-l-[3px] border-t-[3px]', 'right-0 top-0 border-r-[3px] border-t-[3px]', 'bottom-0 left-0 border-b-[3px] border-l-[3px]', 'bottom-0 right-0 border-b-[3px] border-r-[3px]'].map((corner) => (
          <span key={corner} className={cn('absolute h-2.5 w-2.5 border-primary', corner)} />
        ))}
      </span>
      {links.map(({ id, label }) => (
        <Link
          key={id}
          ref={(el) => {
            refs.current[id] = el
          }}
          href={`/#${id}`}
          aria-current={current === id ? 'location' : undefined}
          onMouseEnter={() => setHovered(id)}
          onFocus={() => setHovered(id)}
          onBlur={() => setHovered(null)}
          className="group flex h-10 items-center whitespace-nowrap rounded px-4 text-[0.9375rem] font-medium"
        >
          <RollText>{label}</RollText>
        </Link>
      ))}
    </nav>
  )
}

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false)
  const [docked, setDocked] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const topRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!topRef.current) return
    const observer = new IntersectionObserver(([entry]) => setDocked(!entry.isIntersecting))
    observer.observe(topRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setIsOpen(false)
      toggleRef.current?.focus()
    }
    // The menu only exists below md; release the scroll lock if the viewport grows past it.
    const desktop = window.matchMedia('(min-width: 768px)')
    const onResize = () => desktop.matches && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [isOpen])

  return (
    <>
      <div ref={topRef} aria-hidden className="absolute top-0 h-24 w-px" />
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 px-3 sm:px-5 md:top-4">
        <div
          className={cn(
            'mx-auto flex items-center justify-between gap-1.5 transition-[max-width] duration-700 ease-settle [&>*]:pointer-events-auto',
            docked ? 'max-w-[82.5rem] md:max-w-[42.875rem]' : 'max-w-[82.5rem]',
          )}
        >
          <Link
            href="/"
            className={cn(
              island,
              'group flex h-14 shrink-0 items-center bg-ink px-4 ring-1 ring-inset ring-white/15',
            )}
          >
            <img
              src="/logo.svg"
              alt="IK Smart Solution"
              className="h-12 w-auto transition-transform duration-500 ease-settle group-hover:scale-110"
            />
          </Link>

          <DesktopLinks />

          <div className={cn(island, 'hidden bg-card p-1.5 md:block')}>
            <Link href="/#contact" className={buttonVariants()}>
              <RollText>Free Assessment</RollText>
            </Link>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className={cn(island, 'relative h-14 w-14 bg-card md:hidden')}
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {[0, 1].map((i) => (
              <span
                key={i}
                className={cn(
                  'absolute left-[1.125rem] top-[1.6875rem] h-0.5 w-5 bg-ink transition-transform duration-300 ease-settle',
                  i === 0 ? '-translate-y-1' : 'translate-y-1',
                  isOpen && (i === 0 ? 'translate-y-0 rotate-45' : 'translate-y-0 -rotate-45'),
                )}
              />
            ))}
          </button>
        </div>

        {isOpen && (
          <div
            id="mobile-menu"
            className={cn(island, 'animate-hero pointer-events-auto mt-1.5 bg-card p-5 md:hidden')}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {links.map(({ id, label }, i) => (
                <Link
                  key={id}
                  href={`/#${id}`}
                  onClick={() => setIsOpen(false)}
                  className="type-title animate-hero rounded-md py-3 text-3xl"
                  style={{ animationDelay: `${0.05 + i * 0.05}s` }}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <Link
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className={buttonVariants({ size: 'lg', className: 'mt-5 w-full' })}
            >
              Book a Free Assessment
            </Link>
          </div>
        )}
      </header>
    </>
  )
}
