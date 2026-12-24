import { generateMetadata as buildMetadata } from '@/lib/metadata'
import { ContactForm } from '@/components/contact/ContactForm'
import { NavBar } from '@/components/home/NavBar'
import { SiteFooter } from '@/components/home/SiteFooter'
import type { Metadata } from 'next'

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us — Free Security Assessment in Toronto & GTA',
  description:
    'Book a free on-site security assessment with IK Smart Solution. Serving Toronto and the GTA with custom CCTV, access control, and smart home systems. Call 437-606-3658.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <NavBar />
      <main className="shell grid gap-12 pb-24 pt-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20 lg:pt-44">
        <div>
          <h1 className="type-display text-4xl sm:text-5xl">
            Book a Free Site Assessment in Toronto &amp; GTA
          </h1>
          <p className="type-lead mt-5 max-w-md">
            Tell us about your property and goals. We&apos;ll arrange a free on-site visit and come
            back with a custom system design — no pressure, no obligation.
          </p>
        </div>
        <div className="rounded-panel border border-border bg-card p-6 sm:p-10">
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
