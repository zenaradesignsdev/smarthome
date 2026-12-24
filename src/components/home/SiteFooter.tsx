import Link from 'next/link'

const columns = [
  {
    title: 'Solutions',
    href: '/#solutions',
    items: ['CCTV', 'Access Control', 'Smart Locks', 'Alarm Systems'],
  },
  { title: 'Company', href: '/#contact', items: ['Contact Us'] },
]

export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink pb-8 pt-16 text-white">
      <div className="shell">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[minmax(0,2fr)_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-4 rounded">
              <img src="/logo.svg" alt="" className="h-16 w-auto" />
              <span className="type-title text-2xl">IK Smart Solution</span>
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed text-ink-muted">
              High-performance security engineering for the modern architectural landscape.
              Professional systems, military-grade reliability.
            </p>
            <a
              href="https://ca.nextdoor.com/pages/smart-house/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="IK Smart Solution on Nextdoor"
              className="mt-6 inline-block rounded opacity-80 transition-opacity duration-200 hover:opacity-100"
            >
              <img src="/logo-nextdoor.png" alt="Nextdoor" className="h-10 w-auto brightness-0 invert" />
            </a>
          </div>

          {columns.map(({ title, href, items }) => (
            <div key={title}>
              <h2 className="font-semibold">{title}</h2>
              <ul className="mt-3">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href={href}
                      className="inline-block rounded py-1.5 text-ink-muted transition-colors duration-200 hover:text-primary"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-ink-line pt-6 text-sm text-ink-muted sm:flex-row">
          <p>© {new Date().getFullYear()} IK Smart Solution Security. Serving the GTA with Precision.</p>
          <a
            href="https://www.zenaradesigns.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded transition-colors duration-200 hover:text-primary"
          >
            Designed by Zenara Designs
          </a>
        </div>
      </div>
    </footer>
  )
}
