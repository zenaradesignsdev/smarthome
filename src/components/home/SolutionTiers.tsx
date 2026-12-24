import Link from 'next/link'
import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'
import { buttonVariants } from '@/components/ui/button'
import { RevealText } from '@/components/ui/reveal-text'

const tiers = [
  {
    name: 'Essential',
    tagline: 'Core protection for smaller properties',
    priceHint: 'Entry level',
    featured: false,
    features: [
      'IP security cameras',
      'Smart lock',
      'Alarm system',
      'Remote viewing via mobile app',
      'Professional installation & full setup',
    ],
    cta: 'Get a Quote',
  },
  {
    name: 'Standard',
    tagline: 'Expanded coverage, smarter control',
    priceHint: 'Most popular',
    featured: true,
    features: [
      'IP security cameras — extended coverage',
      'Smart locks',
      'Multi-zone alarm system',
      'Remote viewing & motion alerts',
      'Guest access codes & remote control',
      'Professional installation & full setup',
    ],
    cta: 'Get a Quote',
  },
  {
    name: 'Premium',
    tagline: 'Full-property coverage, inside & out',
    priceHint: 'Full coverage',
    featured: false,
    features: [
      'IP security cameras — full perimeter',
      'Smart locks on all entry points',
      'Multi-zone alarm with 24/7 monitoring',
      'Cloud backup & remote access',
      'Advanced motion detection & alerts',
      'Professional installation & full setup',
    ],
    cta: 'Get a Quote',
  },
]

export function SolutionTiers() {
  return (
    <section id="packages" className="py-20 lg:py-32">
      <div className="shell">
        <div className="grid gap-5 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <p className="font-semibold text-muted-foreground">Service Packages</p>
            <h2 className="type-display mt-3 text-4xl sm:text-5xl"><RevealText>Same Service. Every Package.</RevealText></h2>
          </div>
          <p className="type-lead">
            Every package comes with the same professional installation, configuration, and support — what changes is the hardware bundle. Choose the coverage that fits your property.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:mt-20 lg:grid-cols-[1fr_1.15fr_1fr] lg:items-center lg:gap-0">
          {tiers.map(({ name, tagline, priceHint, featured, features, cta }, i) => (
            <article
              key={name}
              className={cn(
                'flex flex-col rounded-panel p-7 sm:p-9',
                featured
                  ? 'on-ink bg-ink text-white lg:py-14'
                  : 'border border-border bg-card lg:h-full',
                i === 0 && 'lg:rounded-r-none lg:border-r-0',
                i === 2 && 'lg:rounded-l-none lg:border-l-0',
              )}
            >
              <p
                className={cn(
                  'self-start text-sm font-semibold',
                  featured ? 'rounded bg-primary px-2.5 py-1 text-primary-foreground' : 'py-1 text-muted-foreground',
                )}
              >
                {priceHint}
              </p>
              <h3 className="type-title mt-4 text-4xl">{name}</h3>
              <p className={cn('mt-2', featured ? 'text-ink-muted' : 'text-muted-foreground')}>{tagline}</p>

              <ul
                className={cn(
                  'mb-8 mt-7 flex-1 space-y-3.5 border-t pt-7',
                  featured ? 'border-ink-line' : 'border-border',
                )}
              >
                {features.map((feat) => (
                  <li key={feat} className="flex gap-3">
                    <Check
                      className={cn('mt-0.5 h-5 w-5 shrink-0', featured && 'text-primary')}
                      strokeWidth={2}
                      aria-hidden
                    />
                    {feat}
                  </li>
                ))}
              </ul>

              <Link
                href="/#contact"
                aria-label={`${cta}: ${name}`}
                className={buttonVariants({ variant: featured ? 'default' : 'outline', size: 'lg' })}
              >
                {cta}
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-muted-foreground">
          All packages include a free site assessment. Camera placement, lock compatibility, and alarm zones are confirmed on-site before any work begins.
        </p>
      </div>
    </section>
  )
}
