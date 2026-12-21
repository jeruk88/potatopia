'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

type Line = { text: string; accent?: boolean }

type WordRevealProps = {
  lines: Line[]
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  accentClassName?: string
  scrub?: boolean
}

export function WordReveal({
  lines,
  as: Tag = 'h2',
  className,
  accentClassName = 'text-primary',
  scrub = true,
}: WordRevealProps) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll<HTMLElement>('[data-word]')
      gsap.fromTo(
        words,
        { opacity: 0, yPercent: 60, rotate: 4, filter: 'blur(6px)' },
        {
          opacity: 1,
          yPercent: 0,
          rotate: 0,
          filter: 'blur(0px)',
          ease: 'power3.out',
          stagger: 0.12,
          duration: scrub ? 1 : 0.7,
          scrollTrigger: scrub
            ? { trigger: el, start: 'top 88%', end: 'top 45%', scrub: 0.6 }
            : { trigger: el, start: 'top 90%' },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [scrub])

  const label = lines.map((l) => l.text).join(' ')

  return (
    <Tag ref={ref} aria-label={label} className={cn('font-display text-balance', className)}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true" className={cn('block', line.accent && accentClassName)}>
          {line.text.split(' ').map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <span data-word className="inline-block will-change-transform">
                {word}
                {'\u00A0'}
              </span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
