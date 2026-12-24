'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/cn'
import { buttonVariants } from '@/components/ui/button'

/** Small-screen shortcut to the form (the nav carries it from md up). Hidden over the hero, and from the form down, where it would be redundant. */
export function FloatingCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero')
    const contact = document.getElementById('contact')
    if (!hero || !contact) return
    let pastHero = false
    let reachedContact = false
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (target === hero) pastHero = !isIntersecting
        else reachedContact = isIntersecting || boundingClientRect.top < 0
      }
      setVisible(pastHero && !reachedContact)
    })
    observer.observe(hero)
    observer.observe(contact)
    return () => observer.disconnect()
  }, [])

  return (
    <a
      href="#contact"
      className={cn(
        buttonVariants({ size: 'lg' }),
        'fixed bottom-4 right-4 z-40 shadow-[0_8px_24px_-8px_hsl(204_16%_10%/0.45)] transition-[opacity,transform,visibility,background-color] duration-300 md:hidden',
        !visible && 'invisible translate-y-3 opacity-0',
      )}
    >
      Get a Free Assessment
    </a>
  )
}
