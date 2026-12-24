import { Star } from 'lucide-react'
import { cn } from '@/lib/cn'
import { RevealText } from '@/components/ui/reveal-text'

const testimonials = [
  {
    quote:
      "They didn't push any particular brand. They showed us three options at different price points, explained the trade-offs clearly, and let us decide. The system they installed is exactly what we needed.",
    name: 'David L.',
    location: 'North York, Toronto',
  },
  {
    quote:
      "I'd been quoted far more by other providers who were clearly just pushing their preferred equipment. IK Smart Solution came in, assessed our property, and designed something genuinely tailored to us.",
    name: 'Sarah M.',
    location: 'Bridle Path, Toronto',
  },
  {
    quote:
      "What stood out was the transparency. We saw options from budget to premium, understood the differences, and chose what made sense. The installation was flawless and the system has been rock-solid.",
    name: 'Marcus R.',
    location: 'Oakville, GTA',
  },
]

export function Testimonials() {
  return (
    <section className="bg-card py-20 lg:py-32">
      <div className="shell">
        <p className="font-semibold text-muted-foreground">Client Feedback</p>
        <h2 className="type-display mt-3 text-4xl sm:text-5xl"><RevealText>Security Proven in the Field</RevealText></h2>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-20">
          {testimonials.map(({ quote, name, location }, i) => {
            const lead = i === 0
            return (
              <figure
                key={name}
                className={cn(
                  'flex flex-col',
                  lead ? 'lg:row-span-2' : 'border-t border-border pt-10 lg:pt-8',
                  i === 1 && 'lg:border-t-0 lg:pt-0',
                )}
              >
                <div role="img" aria-label="5 out of 5 stars" className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className={cn('fill-primary text-primary', lead ? 'h-6 w-6' : 'h-4 w-4')} />
                  ))}
                </div>
                <blockquote
                  className={cn(
                    'mt-5 text-pretty',
                    lead ? 'type-title text-2xl !leading-snug sm:text-[2.125rem]' : 'text-lg leading-relaxed',
                  )}
                >
                  &ldquo;{quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5">
                  <span className="font-semibold">{name}</span>
                  <span className="block text-muted-foreground">{location}</span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
