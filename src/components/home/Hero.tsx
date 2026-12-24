import { Fragment } from 'react'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { Image } from '@/components/ui/image'
import { buttonVariants } from '@/components/ui/button'

const HERO_PHOTO =
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2400&q=80'

const headline = ['Intelligent', 'Security For', 'Every Property']

const trust = [
  { value: '200+', label: 'Installations' },
  { value: 'All Brands', label: 'Brand Agnostic' },
  { value: 'Homes & Warehouses', label: 'GTA Based' },
]

/**
 * Detection frames around the home's entry points, in the photo's own coordinates (1200 x 800).
 * `slice` crops the SVG exactly as object-cover crops the photo, so they stay aligned.
 */
const frames = [
  { x: 664, y: 420, w: 262, h: 180 },
  { x: 994, y: 408, w: 62, h: 192 },
]

function DetectionFrames() {
  const c = 16
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 hidden h-full w-full lg:block"
      fill="none"
      aria-hidden="true"
    >
      {frames.map(({ x, y, w, h }, i) => (
        <path
          key={x}
          className="animate-frame"
          style={{ animationDelay: `${1.1 + i * 0.22}s`, transformOrigin: `${x + w / 2}px ${y + h / 2}px` }}
          stroke="hsl(var(--primary))"
          strokeWidth="3"
          d={`M${x} ${y + c}V${y}H${x + c} M${x + w - c} ${y}H${x + w}V${y + c} M${x + w} ${y + h - c}V${y + h}H${x + w - c} M${x + c} ${y + h}H${x}V${y + h - c}`}
        />
      ))}
    </svg>
  )
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative lg:flex lg:min-h-[clamp(40rem,100dvh,68rem)] lg:items-end"
    >
      <div className="relative h-[38svh] min-h-[17rem] overflow-hidden lg:absolute lg:inset-0 lg:h-auto">
        <div className="animate-hero-photo absolute inset-0">
          <Image
            src={HERO_PHOTO}
            alt="Modern two-storey home at dusk with its interior lights on"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_50%] lg:object-center"
          />
          <DetectionFrames />
        </div>
      </div>

      {/* Cut out of the photo's corner, and continuous with the page below */}
      <div className="relative bg-background px-5 pb-10 pt-9 sm:px-8 lg:w-[46%] lg:rounded-tr-[1.75rem] lg:pb-14 lg:pl-[max(2rem,calc((100vw-84rem)/2+2rem))] lg:pr-10 lg:pt-12">
        <h1 className="type-display text-[clamp(2.125rem,11.25vw,2.75rem)] sm:text-6xl lg:text-[clamp(2.75rem,4.5vw,4.25rem)]">
          {headline.map((line, l) => (
            <Fragment key={line}>
              {l > 0 && ' '}
              <span className="block whitespace-nowrap">
                {line.split(' ').map((word, w) => (
                  <Fragment key={word}>
                    {w > 0 && ' '}
                    <span
                      className="hero-word"
                      style={{ animationDelay: `${0.1 + (l * 2 + w) * 0.11}s` }}
                    >
                      {word}
                    </span>
                  </Fragment>
                ))}
              </span>
            </Fragment>
          ))}
        </h1>
        <p className="animate-hero mt-5 text-lg font-semibold" style={{ animationDelay: '0.65s' }}>
          Homes &amp; Warehouses
        </p>
        <p className="type-lead animate-hero mt-2 max-w-[34rem]" style={{ animationDelay: '0.73s' }}>
          We design and build custom security &amp; smart home systems — not tied to any brand, not
          pushing inventory. Every solution is engineered around your property, goals, and budget.
        </p>
        <div className="animate-hero mt-7 flex flex-wrap gap-3" style={{ animationDelay: '0.81s' }}>
          <a href="tel:+14376063658" className={buttonVariants({ size: 'lg' })}>
            <Phone aria-hidden />
            Call Now
          </a>
          <Link href="/#services" className={buttonVariants({ variant: 'outline', size: 'lg' })}>
            Our Services
          </Link>
        </div>
      </div>

      <dl className="relative flex flex-wrap gap-x-10 gap-y-4 bg-primary px-5 py-6 text-primary-foreground sm:px-8 lg:rounded-tr-panel">
        {trust.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-sm">{label}</dt>
            <dd className="type-title text-xl">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
