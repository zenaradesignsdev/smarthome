'use client'

import { Fragment, useRef } from 'react'
import { m, useScroll, useTransform, type MotionValue } from 'framer-motion'

const lines = [
  { text: "We Don't Sell Brands —", className: 'block' },
  { text: 'We Build Solutions', className: 'block text-primary' },
]
const total = lines.reduce((n, { text }) => n + text.split(' ').length, 0)

function Word({ children, index, progress }: { children: string; index: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [index / total, (index + 1) / total], [0.16, 1])
  return (
    <m.span style={{ opacity }} className="motion-reduce:!opacity-100">
      {children}
    </m.span>
  )
}

/** The philosophy headline, lit word by word as it is scrolled through. */
export function ScrollStatement() {
  const ref = useRef<HTMLHeadingElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.5'] })
  let index = 0

  return (
    <h2 ref={ref} className="type-display text-[clamp(2.5rem,6.2vw,5.75rem)]">
      {lines.map(({ text, className }, l) => (
        <span key={text} className={className}>
          {l > 0 && ' '}
          {text.split(' ').map((word, i) => (
            <Fragment key={i}>
              {i > 0 && ' '}
              <Word index={index++} progress={scrollYProgress}>
                {word}
              </Word>
            </Fragment>
          ))}
        </span>
      ))}
    </h2>
  )
}
