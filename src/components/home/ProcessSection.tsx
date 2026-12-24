import { RevealText } from '@/components/ui/reveal-text'

const steps = [
  {
    number: '1',
    title: 'Assessment',
    description:
      "A comprehensive audit of your site's physical vulnerabilities and technical requirements.",
  },
  {
    number: '2',
    title: 'Design',
    description:
      'Custom architecture plans detailing camera angles, network hubs, and sensor placements.',
  },
  {
    number: '3',
    title: 'Installation',
    description:
      'Bespoke integration by certified technicians with zero visible wiring and system testing.',
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="bg-card py-20 lg:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="type-display text-4xl sm:text-5xl"><RevealText>Precision Deployment</RevealText></h2>
          <p className="type-lead mt-5 max-w-md">
            From first consultation to final commissioning, our white-glove process ensures zero
            friction and absolute reliability.
          </p>
        </div>

        <ol>
          {steps.map(({ number, title, description }, i) => (
            <li key={number} className="relative flex gap-6 pb-14 last:pb-0 sm:gap-10 lg:pb-20">
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute bottom-0 left-7 top-14 w-0.5 -translate-x-1/2 bg-primary" />
              )}
              <span className="type-title flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-primary text-2xl">
                {number}
              </span>
              <div className="pt-1.5">
                <h3 className="type-title text-3xl sm:text-4xl">{title}</h3>
                <p className="type-lead mt-3 max-w-lg">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
