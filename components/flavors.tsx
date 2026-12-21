'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Check } from 'lucide-react'
import { flavors } from '@/lib/site'
import { WordReveal } from './word-reveal'

export function Flavors() {
  return (
    <section id="rasa" className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <p className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">Pilihan rasa</p>
        <WordReveal
          className="max-w-3xl text-4xl font-bold leading-[1.02] sm:text-5xl md:text-6xl"
          lines={[{ text: 'Dua rasa,' }, { text: 'sama-sama dipanggang.', accent: true }]}
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {flavors.map((f, i) => (
            <motion.article
              key={f.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10, rotate: i ? 1 : -1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ type: 'spring', stiffness: 200, damping: 20, delay: i * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-[2rem] border-4 border-crust bg-card text-card-foreground shadow-[8px_8px_0_0_var(--crust)]"
            >
              <div className="overflow-hidden bg-secondary">
                <Image
                  src={f.image || '/placeholder.svg'}
                  alt={f.alt}
                  width={1024}
                  height={1024}
                  className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-4xl font-bold">{f.name}</h3>
                  <span className="text-sm font-semibold text-primary">{f.tagline}</span>
                </div>
                <p className="leading-relaxed text-muted-foreground">{f.description}</p>
                <ul className="mt-auto flex flex-wrap gap-2">
                  {f.notes.map((n) => (
                    <li
                      key={n}
                      className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1.5 text-sm font-semibold"
                    >
                      <Check className="size-4 text-primary" aria-hidden="true" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
