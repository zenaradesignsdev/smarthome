import { Phone, Mail } from 'lucide-react'
import { ContactForm } from '@/components/contact/ContactForm'
import { RevealText } from '@/components/ui/reveal-text'

const channels = [
  { icon: Phone, label: 'Direct Line', value: '437.606.3658', href: 'tel:+14376063658' },
  { icon: Mail, label: 'Email', value: 'smarthousecan@gmail.com', href: 'mailto:smarthousecan@gmail.com' },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="min-w-0">
          <h2 className="type-display text-[clamp(1.75rem,9.5vw,2.25rem)] sm:text-5xl lg:text-6xl"><RevealText>Secure Your Sanctuary Today</RevealText></h2>
          <p className="type-lead mt-5 max-w-md">
            Ready to upgrade your property&apos;s intelligence and security? Complete the form and our
            design consultants will contact you to schedule a professional site audit.
          </p>

          <address className="mt-10 space-y-2 not-italic">
            {channels.map(({ icon: Icon, label, value, href }) => (
              <a key={href} href={href} className="group flex items-center gap-4 rounded-lg py-2">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-ink text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-ink">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-muted-foreground">{label}</span>
                  <span className="type-title block text-[clamp(0.9375rem,4.9vw,1.125rem)] [overflow-wrap:anywhere] sm:text-xl">{value}</span>
                </span>
              </a>
            ))}
          </address>
        </div>

        <div className="rounded-panel border border-border bg-card p-6 sm:p-10">
          <ContactForm />
        </div>
      </div>
    </section>
  )
}
