'use client'

import { useEffect, useRef, useState } from 'react'
import { Video, Fingerprint, Lock, Bell, Wifi, Volume2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'
import { FloorPlan, type PlanLayer } from './FloorPlan'
import { RevealText } from '@/components/ui/reveal-text'

const services: { id: PlanLayer; icon: LucideIcon; title: string; description: string }[] = [
  {
    id: 'video',
    icon: Video,
    title: 'Video Surveillance',
    description:
      'Thermal imaging and AI-powered person detection with encrypted off-site cloud storage.',
  },
  {
    id: 'access',
    icon: Fingerprint,
    title: 'Access Control',
    description: 'Keyless entry management with temporary guest codes and biometric validation.',
  },
  {
    id: 'locks',
    icon: Lock,
    title: 'Smart Locks',
    description: 'Automated deadbolts that integrate with your smart home protocols seamlessly.',
  },
  {
    id: 'alarm',
    icon: Bell,
    title: 'Alarm Systems',
    description:
      'Redundant cellular monitoring that alerts our 24/7 command center in milliseconds.',
  },
  {
    id: 'wifi',
    icon: Wifi,
    title: 'Wi-Fi Networks',
    description: 'Enterprise-grade mesh networks ensuring your security backbone never drops.',
  },
  {
    id: 'audio',
    icon: Volume2,
    title: 'Audio Systems',
    description: 'High-fidelity whole-home audio that doubles as a deterrent system.',
  },
]

export function ServicesGrid() {
  const [active, setActive] = useState<PlanLayer>('video')
  // Auto-play runs on large screens only, while the list is in view and nobody is using it.
  const [autoplay, setAutoplay] = useState(false)
  const [inView, setInView] = useState(false)
  const [engaged, setEngaged] = useState(false)
  const listRef = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const list = listRef.current
    if (!list) return
    const allowed = window.matchMedia(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
    )
    const sync = () => setAutoplay(allowed.matches)
    sync()
    allowed.addEventListener('change', sync)
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    })
    observer.observe(list)
    return () => {
      allowed.removeEventListener('change', sync)
      observer.disconnect()
    }
  }, [])

  const advance = () => {
    const next = (services.findIndex(({ id }) => id === active) + 1) % services.length
    setActive(services[next].id)
  }

  /** An explicit choice ends auto-play. */
  const choose = (id: PlanLayer) => {
    setActive(id)
    setAutoplay(false)
  }

  // On small screens the plan is pinned above the list, so scrolling drives it.
  useEffect(() => {
    const list = listRef.current
    if (!list || window.matchMedia('(min-width: 1024px)').matches) return
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        if (hit) setActive((hit.target as HTMLElement).dataset.service as PlanLayer)
      },
      { rootMargin: '-60% 0px -39% 0px' },
    )
    Array.from(list.children).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="py-20 lg:py-32">
      <div className="shell">
        <div className="max-w-3xl">
          <p className="font-semibold text-muted-foreground">What We Build</p>
          <h2 className="type-display mt-3 text-4xl sm:text-5xl"><RevealText>End-to-End Systems, Built for You</RevealText></h2>
          <p className="type-lead mt-5 max-w-[42rem]">
            We cover every layer of a modern security and smart home system — designing, supplying,
            installing, and configuring each component as part of one cohesive solution.
          </p>
        </div>

        <div className="mt-10 lg:mt-14 lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          <div className="sticky top-20 z-10 -mx-5 bg-background px-5 py-3 sm:-mx-8 sm:px-8 lg:top-28 lg:m-0 lg:self-start lg:p-0">
            <div className="h-60 rounded-panel bg-primary p-3 sm:h-80 lg:aspect-[8/7] lg:h-auto lg:p-8">
              <FloorPlan active={active} />
            </div>
          </div>

          <ul
            ref={listRef}
            onMouseEnter={() => setEngaged(true)}
            onMouseLeave={() => setEngaged(false)}
            onFocus={() => setEngaged(true)}
            onBlur={() => setEngaged(false)}
            className="mt-4 divide-y divide-border border-y border-border lg:mt-0"
          >
            {services.map(({ id, icon: Icon, title, description }) => {
              const on = active === id
              return (
                <li
                  key={id}
                  data-service={id}
                  onMouseEnter={() => setActive(id)}
                  className="relative flex gap-5 py-6"
                >
                  <span
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-colors duration-300',
                      on ? 'bg-ink text-primary' : 'bg-secondary text-foreground',
                    )}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div>
                    <h3 className="type-title text-xl">
                      {/* The button's hit area stretches over the whole row */}
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => choose(id)}
                        onFocus={() => setActive(id)}
                        className="rounded text-left after:absolute after:inset-0"
                      >
                        {title}
                      </button>
                    </h3>
                    <p className="mt-1 leading-relaxed text-muted-foreground">{description}</p>
                  </div>
                  {on && autoplay && (
                    <span
                      aria-hidden
                      onAnimationEnd={advance}
                      className="animate-progress absolute inset-x-0 -bottom-px h-0.5 origin-left bg-ink"
                      style={{ animationPlayState: inView && !engaged ? 'running' : 'paused' }}
                    />
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
