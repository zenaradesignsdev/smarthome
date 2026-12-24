import { ScrollStatement } from './ScrollStatement'

const pillars = [
  {
    number: '01',
    title: 'Brand Agnostic',
    body: "We evaluate Hikvision, Dahua, Axis, Bosch, and others on merit. Our recommendation is based on performance and value for your project — never on supplier agreements.",
  },
  {
    number: '02',
    title: 'Budget Flexible',
    body: 'Whether your budget is $1,000 or $100,000, you receive the same rigorous design process. We match the equipment tier to your goals — not to our margins.',
  },
  {
    number: '03',
    title: 'Complete Ownership',
    body: 'We design, procure, install, configure, and hand over a fully working system. One point of contact from first consultation to final sign-off. No subcontractors.',
  },
]

export function BrandIndependence() {
  return (
    <section className="on-ink bg-ink py-20 text-white lg:py-32">
      <div className="shell">
        <p className="font-semibold text-ink-muted">Our Philosophy</p>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end lg:gap-16">
          <ScrollStatement />
          <blockquote>
            <p className="text-lg leading-relaxed">
              &ldquo;We don&apos;t sell what&apos;s convenient for us&nbsp;—&nbsp;we build
              what&apos;s right for you.&rdquo;
            </p>
            <footer className="mt-3 text-ink-muted">— Ilkhom Khamidov</footer>
          </blockquote>
        </div>

        <ul className="mt-16 border-t border-ink-line lg:mt-24">
          {pillars.map(({ number, title, body }) => (
            <li
              key={number}
              className="grid gap-x-10 gap-y-3 border-b border-ink-line py-8 sm:grid-cols-[3rem_minmax(0,1fr)] lg:grid-cols-[3rem_minmax(0,5fr)_minmax(0,7fr)] lg:py-10"
            >
              <span className="type-title text-2xl text-primary">{number}</span>
              <h3 className="type-title text-2xl lg:text-3xl">{title}</h3>
              <p className="max-w-[60ch] text-lg leading-relaxed text-ink-muted sm:col-start-2 lg:col-start-3">
                {body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
