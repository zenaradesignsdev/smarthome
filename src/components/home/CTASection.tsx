import Link from 'next/link'
import { Phone } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { RevealText } from '@/components/ui/reveal-text'

export function CTASection() {
  return (
    <section className="bg-primary py-16 text-primary-foreground lg:py-24">
      <div className="shell grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
        <div>
          <h2 className="type-display text-[clamp(1.75rem,9.5vw,2.25rem)] sm:text-5xl lg:text-6xl"><RevealText>Planning a New Installation?</RevealText></h2>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed">
            Partner with IK Smart Solution during your property&apos;s construction or renovation for
            seamless, hidden security integration.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/#contact" className={buttonVariants({ variant: 'ink', size: 'lg' })}>
            Contact Our Team
          </Link>
          <a
            href="tel:+14376063658"
            className={buttonVariants({
              variant: 'outline',
              size: 'lg',
              className: 'border-ink hover:bg-ink hover:text-white',
            })}
          >
            <Phone aria-hidden />
            437.606.3658
          </a>
        </div>
      </div>
    </section>
  )
}
