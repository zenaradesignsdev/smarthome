import { Check } from 'lucide-react'
import { RevealText } from '@/components/ui/reveal-text'

const services = [
  'Video Surveillance',
  'Access Control',
  'Smart Locks',
  'Alarm Systems',
  'Wi-Fi Networks',
  'Audio Systems',
]

const features = [
  'No manufacturer contracts — we source what performs best for your project.',
  'Rapid on-site support within 4 hours anywhere across the GTA.',
  'Expertise in heritage homes, modern condos, and commercial properties.',
]

const brands = [
  { name: 'Hikvision', logo: '/logo-hikvision.svg', size: 'w-40 sm:w-52' },
  { name: 'Dahua', logo: '/logo-dahua.svg', size: 'w-32 sm:w-44' },
  { name: 'Axis', logo: '/logo-axis.svg', size: 'w-32 sm:w-44' },
  { name: 'Bosch', logo: '/logo-bosch.svg', size: 'w-44 sm:w-60' },
]

export function GTASection() {
  return (
    <section id="solutions" className="py-20 lg:py-32">
      <div className="shell grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="font-semibold text-muted-foreground">Toronto &amp; GTA</p>
          <h2 className="type-display mt-3 text-4xl sm:text-5xl"><RevealText>Local Integrators, Independent by Design</RevealText></h2>
          <p className="type-lead mt-5">
            Based in Toronto, we work across all major manufacturers — evaluating Hikvision, Dahua,
            Axis, Bosch, and others — and recommending what fits each project, not what we&apos;re
            incentivised to sell. Our advice is always driven by your requirements.
          </p>
          <ul className="mt-8 space-y-4">
            {features.map((feature) => (
              <li key={feature} className="flex gap-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-primary">
                  <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden />
                </span>
                <span className="leading-relaxed">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-panel border border-border bg-border">
            {brands.map(({ name, logo, size }) => (
              <li key={name} className="flex h-36 items-center justify-center bg-white p-5 sm:h-52">
                <img src={logo} alt={name} className={`${size} max-h-full object-contain`} />
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2 font-medium sm:grid-cols-3">
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
