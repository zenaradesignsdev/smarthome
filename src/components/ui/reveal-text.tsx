'use client'

import { Fragment, useEffect, useRef, useState } from 'react'

/**
 * Words rise out of a mask when scrolled into view. Goes inside a heading.
 * The server markup is plain visible text; words are only hidden after mount, and only
 * when they are still below the fold, so nothing depends on JavaScript to be readable.
 */
export function RevealText({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [state, setState] = useState<'static' | 'waiting' | 'shown'>('static')

  useEffect(() => {
    const el = ref.current
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return
    setState('waiting')
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also reveal when jumped past, e.g. through an anchor link
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return
        setState('shown')
        observer.disconnect()
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={ref} data-reveal={state}>
      {children.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="text-mask">
            <span className="reveal-word" style={{ transitionDelay: `${i * 55}ms` }}>
              {word}
            </span>
          </span>
        </Fragment>
      ))}
    </span>
  )
}
